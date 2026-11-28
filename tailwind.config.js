/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{svelte,ts,js}'],
  corePlugins: {
    // Layout & Box Model — KEEP
    display: true,
    flex: true,
    flexDirection: true,
    flexWrap: true,
    flexGrow: true,
    flexShrink: true,
    flexBasis: true,
    gridTemplateColumns: true,
    gridTemplateRows: true,
    gridColumn: true,
    gridRow: true,
    gap: true,
    justifyContent: true,
    justifyItems: true,
    justifySelf: true,
    alignContent: true,
    alignItems: true,
    alignSelf: true,
    placeContent: true,
    placeItems: true,
    placeSelf: true,
    padding: true,
    margin: true,
    space: true,
    width: true,
    minWidth: true,
    maxWidth: true,
    height: true,
    minHeight: true,
    maxHeight: true,
    boxSizing: true,
    overflow: true,
    overscrollBehavior: true,
    position: true,
    inset: true,
    zIndex: true,
    float: true,
    clear: true,
    objectFit: true,
    objectPosition: true,
    visibility: true,
    isolation: true,

    // Typography — DISABLE (using CSS vars)
    fontFamily: false,
    fontSize: false,
    fontWeight: false,
    fontStyle: false,
    fontVariantNumeric: false,
    lineHeight: false,
    letterSpacing: false,
    textColor: false,
    textDecoration: false,
    textTransform: false,
    textOverflow: false,
    textIndent: false,
    verticalAlign: false,
    whitespace: false,
    wordBreak: false,
    content: false,

    // Backgrounds & Borders — DISABLE (using CSS vars)
    backgroundColor: false,
    backgroundImage: false,
    backgroundPosition: false,
    backgroundSize: false,
    backgroundRepeat: false,
    backgroundAttachment: false,
    backgroundClip: false,
    backgroundOrigin: false,
    gradientColorStops: false,
    borderColor: false,
    borderRadius: false,
    borderStyle: false,
    borderWidth: false,
    divideColor: false,
    divideWidth: false,
    divideStyle: false,
    ringColor: false,
    ringWidth: false,
    ringOffsetColor: false,
    ringOffsetWidth: false,
    boxShadow: false,

    // Effects — DISABLE
    opacity: false,
    mixBlendMode: false,
    backdropFilter: false,

    // Filters — DISABLE
    blur: false,
    brightness: false,
    contrast: false,
    dropShadow: false,
    grayscale: false,
    hueRotate: false,
    invert: false,
    saturate: false,
    sepia: false,
    backdropBlur: false,
    backdropBrightness: false,
    backdropContrast: false,
    backdropGrayscale: false,
    backdropHueRotate: false,
    backdropInvert: false,
    backdropOpacity: false,
    backdropSaturate: false,
    backdropSepia: false,

    // Tables — KEEP
    borderCollapse: true,
    tableLayout: true,

    // Transitions & Animation — KEEP
    transitionProperty: true,
    transitionDuration: true,
    transitionTimingFunction: true,
    transitionDelay: true,
    animation: true,

    // Transforms — KEEP
    transform: true,
    transformOrigin: true,
    scale: true,
    rotate: true,
    translate: true,
    skew: true,

    // Interactivity — KEEP
    pointerEvents: true,
    resize: true,
    userSelect: true,
    appearance: true,
    cursor: true,
    outline: true,

    // SVG — KEEP
    fill: true,
    stroke: true,
    strokeWidth: true,

    // Accessibility — KEEP
    screenReaders: true,
  },
  theme: {
    extend: {
      // Only extend spacing if needed (Tailwind default 4 = 16px matches our 8pt grid)
      // spacing: {},

      // Z-index for modals, drawers, toasts
      zIndex: {
        base: '0',
        dropdown: '10',
        sticky: '20',
        header: '30',
        modal: '40',
        popover: '50',
        toast: '60',
        tooltip: '70',
      },

      // Transition durations matching our spring curve
      transitionDuration: {
        'fast': '120ms',
        'normal': '280ms',
        'slow': '400ms',
      },

      // Animation keyframes for spring
      keyframes: {
        'spring-in': {
          '0%': { transform: 'scale(0.96) translateY(4px)', opacity: '0' },
          '100%': { transform: 'scale(1) translateY(0)', opacity: '1' },
        },
        'spring-out': {
          '0%': { transform: 'scale(1) translateY(0)', opacity: '1' },
          '100%': { transform: 'scale(0.96) translateY(4px)', opacity: '0' },
        },
      },
      animation: {
        'spring-in': 'spring-in 280ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'spring-out': 'spring-out 200ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
    },
  },
  plugins: [],
}