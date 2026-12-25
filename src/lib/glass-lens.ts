const SVG_NS = 'http://www.w3.org/2000/svg';
const BEZEL = 24;
const MAX_SHIFT = 42;

let nextId = 0;

/** Only Chromium renders SVG filters inside `backdrop-filter`. */
function supportsLens(): boolean {
	const { userAgentData } = navigator as Navigator & {
		userAgentData?: { brands: { brand: string }[] };
	};

	return Boolean(
		userAgentData?.brands.some(({ brand }) => brand === 'Chromium')
	);
}

/**
 * Draw a displacement map for a rounded slab of glass: neutral in the middle,
 * bending toward the center along the edge. Red shifts x, green shifts y.
 */
function drawLensMap(width: number, height: number, radius: number) {
	const canvas = document.createElement('canvas');
	canvas.width = width;
	canvas.height = height;
	const context = canvas.getContext('2d');

	if (!context) {
		return null;
	}

	const image = context.createImageData(width, height);
	const halfWidth = width / 2;
	const halfHeight = height / 2;
	const corner = Math.min(radius, halfWidth, halfHeight);
	const bezel = Math.min(BEZEL, halfWidth, halfHeight);

	for (let y = 0; y < height; y++) {
		for (let x = 0; x < width; x++) {
			const px = x + 0.5 - halfWidth;
			const py = y + 0.5 - halfHeight;
			const qx = Math.abs(px) - halfWidth + corner;
			const qy = Math.abs(py) - halfHeight + corner;
			const inCorner = qx > 0 && qy > 0;
			const length = inCorner ? Math.hypot(qx, qy) : Math.max(qx, qy);
			const depth = corner - length;
			const edge = Math.min(1, Math.max(0, 1 - depth / bezel));
			const bend = 1 - Math.sqrt(1 - edge * edge);
			const normalX = inCorner ? qx / length : qx > qy ? 1 : 0;
			const normalY = inCorner ? qy / length : qx > qy ? 0 : 1;
			const offset = (y * width + x) * 4;

			image.data[offset] = 128 - Math.sign(px) * normalX * bend * 127;
			image.data[offset + 1] = 128 - Math.sign(py) * normalY * bend * 127;
			image.data[offset + 2] = 128;
			image.data[offset + 3] = 255;
		}
	}

	context.putImageData(image, 0, 0);
	return canvas.toDataURL();
}

function createSvgElement(name: string, attributes: Record<string, string>) {
	const element = document.createElementNS(SVG_NS, name);

	for (const [key, value] of Object.entries(attributes)) {
		element.setAttribute(key, value);
	}

	return element;
}

/**
 * Ref callback that refracts whatever scrolls behind a floating glass surface.
 * It publishes `--glass-lens`, which the chrome recipes add to their blur;
 * browsers without support keep the plain blur.
 */
export function glassLens(element: HTMLElement | null) {
	if (!element || !supportsLens()) {
		return;
	}

	const svg = createSvgElement('svg', {
		'aria-hidden': 'true',
		width: '0',
		height: '0',
		style: 'position:absolute;pointer-events:none'
	});
	document.body.append(svg);

	let frame = 0;

	const render = () => {
		frame = 0;
		const width = element.offsetWidth;
		const height = element.offsetHeight;

		if (width === 0 || height === 0) {
			return;
		}

		const radius = Number.parseFloat(
			getComputedStyle(element).borderTopLeftRadius
		);
		const map = drawLensMap(width, height, radius || 0);

		if (!map) {
			return;
		}

		// Chromium caches backdrop filters by id, so each size gets a new one.
		const id = `glass-lens-${nextId++}`;
		const box = {
			x: '0',
			y: '0',
			width: String(width),
			height: String(height)
		};
		const filter = createSvgElement('filter', {
			...box,
			id,
			filterUnits: 'userSpaceOnUse',
			'color-interpolation-filters': 'sRGB'
		});
		filter.append(
			createSvgElement('feImage', {
				...box,
				href: map,
				preserveAspectRatio: 'none',
				result: 'map'
			}),
			createSvgElement('feDisplacementMap', {
				in: 'SourceGraphic',
				in2: 'map',
				scale: String(MAX_SHIFT * 2),
				xChannelSelector: 'R',
				yChannelSelector: 'G'
			})
		);
		svg.replaceChildren(filter);
		element.style.setProperty('--glass-lens', `url(#${id})`);
	};

	const observer = new ResizeObserver(() => {
		if (!frame) {
			frame = requestAnimationFrame(render);
		}
	});
	observer.observe(element);

	return () => {
		observer.disconnect();
		cancelAnimationFrame(frame);
		svg.remove();
		element.style.removeProperty('--glass-lens');
	};
}
