<script lang="ts">
  import { onMount } from 'svelte';
  import { currentRoute, initRouter } from './routes';
  import SettingsPage from './lib/SettingsPage.svelte';

  // Blob position presets (deterministic variety per tile)
  const blobPositions = [
    { blob1: { top: '-16px', right: '-16px' }, blob2: { bottom: '-18px', right: '14px' } },      // Original: top-right, bottom-right
    { blob1: { top: '-20px', left: '-12px' }, blob2: { bottom: '-22px', right: '10px' } },        // Top-left, bottom-right
    { blob1: { top: '-10px', right: '-24px' }, blob2: { bottom: '-14px', left: '18px' } },       // Far top-right, bottom-left
    { blob1: { top: '-24px', right: '8px' }, blob2: { bottom: '-28px', left: '-10px' } },        // Center-top, far bottom-left
    { blob1: { top: '-8px', left: '4px' }, blob2: { bottom: '-16px', right: '-8px' } },          // Slight top-left, far bottom-right
    { blob1: { top: '-18px', right: '-20px' }, blob2: { bottom: '-10px', left: '22px' } },       // Wide top-right, near bottom-left
    { blob1: { top: '-14px', left: '-22px' }, blob2: { bottom: '-24px', right: '4px' } },        // Far top-left, center-bottom
  ];

  // Tool definitions matching client-approved palette
  const tools = [
    {
      id: 'maintenance-fluids',
      title: 'Maintenance Fluids',
      subtitle: 'Holliday-Segar',
      container: '#BAE6FD',
      badge: '#38BDF8',
      ink: '#0C4A6E',
      blob: '#0284C7',
      blobPos: blobPositions[0],
      icon: `
        <svg class="w-14 h-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
          <path d="M 8.2 3.8 
                   C 8.2 2.4, 11.4 2.4, 11.4 3.8 
                   C 13.0 3.9, 13.8 4.4, 13.8 5.4 
                   L 13.8 11.2 
                   C 13.8 12.1, 12.0 13.0, 10.7 13.8 
                   L 8.9 13.8 
                   C 7.6 13.0, 5.8 12.1, 5.8 11.2 
                   L 5.8 5.4 
                   C 5.8 4.4, 6.6 3.9, 8.2 3.8 Z" />
          <circle cx="9.8" cy="3.9" r="0.65" />
          <path d="M 5.8 7.5 Q 7.8 7.9, 9.8 7.5 T 13.8 7.5" stroke-width="0.8" />
          <line x1="12.1" y1="5.7" x2="13.8" y2="5.7" stroke-width="0.7" />
          <line x1="12.7" y1="6.6" x2="13.8" y2="6.6" stroke-width="0.7" />
          <line x1="12.1" y1="8.4" x2="13.8" y2="8.4" stroke-width="0.7" />
          <line x1="12.7" y1="9.3" x2="13.8" y2="9.3" stroke-width="0.7" />
          <line x1="12.1" y1="10.2" x2="13.8" y2="10.2" stroke-width="0.7" />
          <rect x="8.8" y="13.8" width="2.0" height="1.1" rx="0.25" />
          <path d="M 9.0 14.9 L 10.6 14.9 L 10.2 17.2 L 9.4 17.2 Z" />
          <path d="M 9.8 17.2 
                   L 9.8 18.8 
                   C 9.8 21.8, 15.6 21.8, 15.6 18.8 
                   L 15.6 9.2 
                   C 15.6 7.8, 17.6 7.8, 17.6 9.1" />
          <rect x="15.0" y="14.2" width="1.2" height="1.3" rx="0.3" fill="none" />
        </svg>
      `
    },
    {
      id: 'neonatal-jaundice',
      title: 'Neonatal Jaundice',
      subtitle: 'Bilirubin',
      container: '#FEF08A',
      badge: '#FACC15',
      ink: '#713F12',
      blob: '#F59E0B',
      blobPos: blobPositions[1],
      icon: `
        <svg class="w-14 h-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="15" stroke-linecap="round" stroke-linejoin="round">
          <g transform="translate(2.4, 2.4) scale(0.0375)" fill="currentColor">
            <path d="M312.387,255.699c-14.837,0-29.026-5.825-39.642-16.441c-12.026-12.026-17.905-28.639-16.132-45.581 c0.601-5.738,5.741-9.908,11.479-9.304c5.74,0.6,9.905,5.741,9.304,11.479c-1.114,10.645,2.576,21.08,10.124,28.628 s17.974,11.239,28.627,10.124c5.741-0.6,10.878,3.564,11.479,9.304c0.601,5.739-3.564,10.879-9.304,11.479 C316.339,255.596,314.356,255.699,312.387,255.699z" />
            <path d="M312.712,180.378c-8.286,0.001-16.21-3.254-22.139-9.185c-6.716-6.715-10-15.991-9.01-25.45 c0.6-5.739,5.728-9.9,11.479-9.304c5.739,0.6,9.905,5.74,9.304,11.479c-0.33,3.161,0.764,6.258,3.004,8.497 c2.241,2.241,5.344,3.335,8.498,3.005c5.757-0.612,10.879,3.566,11.479,9.304c0.601,5.74-3.565,10.879-9.304,11.479 C314.917,180.32,313.81,180.378,312.712,180.378z" />
            <path d="M362.945,230.61c-8.285,0-16.211-3.255-22.14-9.186c-6.715-6.713-9.999-15.99-9.009-25.448 c0.6-5.739,5.723-9.906,11.479-9.304c5.739,0.6,9.906,5.74,9.304,11.479c-0.33,3.161,0.764,6.258,3.003,8.496 c2.241,2.242,5.336,3.336,8.499,3.006c5.742-0.603,10.879,3.566,11.479,9.304c0.601,5.74-3.565,10.879-9.304,11.479 C365.149,230.553,364.043,230.61,362.945,230.61z" />
            <path d="M423.624,278.498c52.414-52.416,52.414-137.705-0.001-190.12c-0.039-0.04-0.079-0.077-0.119-0.116l0.001-0.001 c-0.04-0.04-0.08-0.075-0.12-0.114c-25.365-25.243-59.025-39.143-94.822-39.143c-35.909,0-69.67,13.984-95.062,39.375 c-52.415,52.416-52.415,137.704,0,190.121c14.326,14.326,31.317,25.018,49.854,31.619c-38.089-2.887-73.505-19.102-100.798-46.396 c-4.08-4.077-10.695-4.079-14.778,0c-4.08,4.08-4.08,10.697,0,14.778c34.168,34.169,79.599,52.987,127.922,52.986 c48.014-0.001,93.168-18.587,127.262-52.343c0.218-0.216,0.442-0.426,0.659-0.644L423.624,278.498L423.624,278.498L423.624,278.498z M248.278,103.155c21.444-21.444,49.956-33.254,80.284-33.254c11.929,0,23.573,1.835,34.621,5.356 c-7.461,2.815-14.308,7.197-20.115,13.004c-8.989,8.988-13.939,20.941-13.938,33.653c0,12.712,4.951,24.664,13.94,33.651 c7.461,7.463,16.835,12.021,26.4,12.837c1.046,0.09,2.085,0.134,3.116,0.134c9.263,0,17.887-3.573,24.551-10.237 c13.8-13.801,14.223-31.212,1.079-44.356c-4.081-4.079-10.696-4.079-14.778,0c-4.08,4.08-4.08,10.697,0,14.778 c2.228,2.227,6.861,6.861-1.078,14.802c-3.062,3.061-6.804,4.429-11.114,4.057c-4.66-0.397-9.42-2.809-13.4-6.791 c-10.408-10.408-10.409-27.343-0.002-37.75c13.993-13.993,36.735-14.026,50.772-0.107c0.075,0.075,0.153,0.147,0.229,0.223 c44.267,44.268,44.267,116.297,0,160.566c-0.671,0.671-1.352,1.326-2.031,1.983c-21.197,20.19-48.873,31.272-78.251,31.272 c-30.327,0-58.839-11.809-80.284-33.254C204.01,219.453,204.01,147.423,248.278,103.155z" />
            <path d="M459.508,52.491C425.657,18.642,380.651,0,332.78,0c-47.872,0-92.88,18.643-126.732,52.494L52.494,206.048 c-69.879,69.88-69.88,183.58-0.002,253.46C86.343,493.358,131.349,512,179.221,512c47.873,0,92.88-18.643,126.731-52.494 l153.554-153.554C529.385,236.073,529.386,122.371,459.508,52.491z M444.728,291.174L291.174,444.728 c-29.904,29.904-69.663,46.374-111.953,46.374S97.173,474.633,67.269,444.73C10.842,388.303,6.007,299.534,52.74,237.548 c-1.007,3.469-1.934,6.967-2.734,10.505c-7.313,32.352-5.638,66.055,4.845,97.465c1.46,4.376,5.537,7.144,9.91,7.144 c1.096,0,2.212-0.174,3.309-0.541c5.473-1.826,8.43-7.745,6.603-13.219c-18.997-56.921-5.035-118.523,36.373-161.602 c-1.344,4.365-2.537,8.784-3.55,13.262c-7.313,32.352-5.638,66.055,4.845,97.466c1.46,4.377,5.536,7.144,9.91,7.144 c1.096,0,2.211-0.174,3.309-0.541c5.473-1.826,8.43-7.745,6.603-13.219c-19.341-57.953-4.54-120.771,38.629-163.938 c-0.045-0.015-0.082-0.031-0.125-0.046l50.157-50.157c29.906-29.903,69.665-46.373,111.957-46.373 c42.29,0,82.047,16.469,111.951,46.372C506.461,129,506.46,229.444,444.728,291.174z" />
          </g>
        </svg>
      `
    },
    {
      id: 'bp-percentile',
      title: 'BP Percentile',
      subtitle: 'Age/Height',
      container: '#FBCFE8',
      badge: '#F472B6',
      ink: '#831843',
      blob: '#DB2777',
      blobPos: blobPositions[2],
      icon: `
        <svg class="w-14 h-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
          <ellipse cx="4.8" cy="10.2" rx="2.5" ry="3.6" transform="rotate(-10 4.8 10.2)" fill="currentColor" stroke="none" />
          <path d="M 5.2 12.8 C 6.4 19.6, 12.2 20.6, 15.3 15.2" stroke-width="1.5"/>
          <g transform="rotate(14 15.8 10.2)">
            <path d="M 10.5 5.4 
                     Q 15.8 3.2, 21.1 5.4 
                     L 21.1 13.6 
                     Q 15.8 16.2, 10.5 13.6 
                     Z" />
            <path d="M 18.0 4.5 L 18.0 14.5" />
            <path d="M 14.2 11.8 
                     C 14.2 11.8, 12.1 10.4, 12.1 9.0 
                     C 12.1 8.1, 12.8 7.5, 13.4 7.5 
                     C 13.8 7.5, 14.1 7.7, 14.2 8.1 
                     C 14.3 7.7, 14.6 7.5, 15.0 7.5 
                     C 15.6 7.5, 16.3 8.1, 16.3 9.0 
                     C 16.3 10.4, 14.2 11.8, 14.2 11.8 Z" fill="currentColor" stroke="none" />
          </g>
        </svg>
      `
    },
    {
      id: 'growth-charts',
      title: 'Growth Charts',
      subtitle: 'WHO/CDC',
      container: '#FED7AA',
      badge: '#FB923C',
      ink: '#7C2D12',
      blob: '#EA580C',
      blobPos: blobPositions[3],
      icon: `
        <svg class="w-14 h-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M 3.5 5.2 L 3.5 20.5 L 18.8 20.5" stroke-width="0.68" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M 2.5 6.3 L 3.5 5.2 L 4.5 6.3" stroke-width="0.68" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M 17.7 19.5 L 18.8 20.5 L 17.7 21.5" stroke-width="0.68" stroke-linecap="round" stroke-linejoin="round" />
          <g transform="translate(2.8, 6.12) scale(0.7)" fill="currentColor" stroke="none">
            <path d="M 6.8 15.0 
                     C 6.8 13.1, 8.9 12.6, 12.0 12.2 
                     C 12.9 11.9, 13.4 10.6, 13.4 8.2 
                     C 12.2 7.5, 11.8 6.1, 12.4 4.9 
                     C 13.1 3.6, 14.9 3.3, 16.3 4.0 
                     C 17.5 4.6, 18.0 5.6, 18.2 6.3 
                     C 19.0 6.5, 19.4 7.3, 19.0 8.1 
                     C 18.6 8.8, 17.5 9.1, 16.0 9.0 
                     L 15.7 19.8 
                     Q 15.7 20.4, 15.1 20.4 
                     L 14.6 20.4 
                     Q 14.0 20.4, 14.0 19.8 
                     L 13.9 16.9 
                     L 13.3 16.9 
                     L 13.2 19.8 
                     Q 13.2 20.4, 12.6 20.4 
                     L 12.2 20.4 
                     Q 11.7 20.4, 11.7 19.8 
                     L 11.7 16.8 
                     L 11.0 16.8 
                     L 10.9 19.8 
                     Q 10.9 20.4, 10.4 20.4 
                     L 10.0 20.4 
                     Q 9.5 20.4, 9.5 19.8 
                     L 9.5 16.9 
                     L 9.0 16.9 
                     L 8.9 19.8 
                     Q 8.9 20.4, 8.3 20.4 
                     L 7.9 20.4 
                     Q 7.4 20.4, 7.4 19.8 
                     C 7.4 17.8, 6.8 16.4, 6.8 15.0 Z" />
            <path d="M 12.3 5.5 Q 10.5 4.9 9.7 5.8 Q 10.5 6.9 12.2 6.6 Z" />
            <path d="M 16.2 4.3 Q 17.4 2.7 18.7 2.8 Q 18.8 4.2 17.3 5.2 Z" />
            <line x1="13.5" y1="4.1" x2="12.9" y2="2.8" stroke="currentColor" stroke-width="0.85" stroke-linecap="round" />
            <circle cx="12.8" cy="2.6" r="0.65" />
            <line x1="15.0" y1="3.9" x2="15.0" y2="2.5" stroke="currentColor" stroke-width="0.85" stroke-linecap="round" />
            <circle cx="15.0" cy="2.3" r="0.65" />
            <path d="M 13.7 8.7 L 13.1 8.9 L 13.7 9.2 
                     L 13.0 9.4 L 13.6 9.7 
                     L 12.9 10.0 L 13.5 10.3 
                     L 12.7 10.6 L 13.3 10.9 
                     L 12.5 11.2 L 13.1 11.5" fill="none" stroke="currentColor" stroke-width="0.45" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M 7.1 14.3 Q 5.8 13.9 5.3 15.0" fill="none" stroke="currentColor" stroke-width="0.8" stroke-linecap="round" />
            <ellipse cx="5.0" cy="15.6" rx="0.55" ry="0.9" transform="rotate(22 5.0 15.6)" />
          </g>
        </svg>
      `
    },
    {
      id: 'paracetamol-overdose',
      title: 'Paracetamol OD',
      subtitle: 'Rumack-Matthew',
      container: '#E9D5FF',
      badge: '#C084FC',
      ink: '#581C87',
      blob: '#9333EA',
      blobPos: blobPositions[4],
      icon: `
        <svg class="w-14 h-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M 8.2 10.6 
                   C 8.2 8.6, 9.6 7.5, 10.6 6.8 
                   L 13.4 6.8 
                   C 14.4 7.5, 15.8 8.6, 15.8 10.6 
                   L 15.8 17.8 
                   C 15.8 18.8, 15.1 19.6, 13.9 19.6 
                   L 10.1 19.6 
                   C 8.9 19.6, 8.2 18.8, 8.2 17.8 Z" />
          <rect x="10.6" y="5.0" width="2.8" height="1.8" rx="0.25" stroke-width="0.6" />
          <line x1="10.3" y1="5.9" x2="13.7" y2="5.9" stroke-width="0.55" />
          <line x1="8.2" y1="11.0" x2="15.8" y2="11.0" stroke-width="0.75" />
          <line x1="8.2" y1="17.4" x2="15.8" y2="17.4" stroke-width="0.75" />
          <ellipse cx="12.0" cy="12.8" rx="2.5" ry="1.05" stroke-width="0.8" />
          <rect x="9.8" y="15.0" width="4.4" height="1.05" rx="0.52" fill="currentColor" stroke="none" />
          <path d="M 13.4 5.0 
                   C 14.3 5.0, 14.4 6.0, 14.4 6.9 
                   C 15.2 7.5, 15.8 8.6, 15.8 10.4 
                   L 15.8 15.4 
                   C 15.8 16.0, 15.1 16.0, 15.1 15.4 
                   L 15.1 12.0 
                   C 15.1 11.4, 14.5 11.4, 14.5 12.1 
                   L 14.5 13.7 
                   C 14.5 14.3, 13.9 14.3, 13.9 13.7 
                   L 13.9 9.2 
                   C 13.9 8.2, 13.2 7.4, 13.1 6.8 
                   L 13.1 5.0 Z" fill="currentColor" stroke="none" />
          <path d="M 10.6 5.0 
                   C 9.8 5.0, 9.7 6.0, 9.7 6.9 
                   C 8.9 7.5, 8.2 8.6, 8.2 10.4 
                   L 8.2 12.6 
                   C 8.2 13.2, 8.8 13.2, 8.8 12.6 
                   L 8.8 10.4 
                   C 8.8 9.8, 9.4 9.8, 9.4 10.5 
                   L 9.4 11.6 
                   C 9.4 12.2, 10.0 12.2, 10.0 11.6 
                   L 10.0 8.8 
                   C 10.0 7.9, 10.7 7.3, 10.7 6.8 
                   L 10.7 5.0 Z" fill="currentColor" stroke="none" />
          <path d="M 8.4 18.7 
                   C 6.6 18.6, 5.2 19.0, 4.5 19.6 
                   C 3.9 20.1, 4.9 20.6, 6.2 20.5 
                   C 7.4 20.4, 7.6 21.3, 9.2 21.5 
                   C 10.8 21.7, 11.6 21.0, 13.0 21.2 
                   C 14.6 21.5, 16.5 21.7, 17.8 21.0 
                   C 18.6 20.6, 17.9 19.9, 19.1 19.6 
                   C 20.1 19.3, 19.6 18.6, 18.0 18.6 
                   C 16.9 18.6, 16.4 19.0, 15.6 18.8 
                   C 15.3 19.3, 14.7 19.6, 13.9 19.6 
                   L 10.1 19.6 
                   C 9.3 19.6, 8.7 19.3, 8.4 18.7 Z" fill="currentColor" stroke="none" />
          <circle cx="3.7" cy="20.4" r="0.35" fill="currentColor" stroke="none" />
          <circle cx="19.6" cy="20.6" r="0.4" fill="currentColor" stroke="none" />
        </svg>
      `
    },
    {
      id: 'weight-loss',
      title: '% Weight Loss',
      subtitle: 'Newborn',
      container: '#BBF7D0',
      badge: '#4ADE80',
      ink: '#14532D',
      blob: '#22C55E',
      blobPos: blobPositions[5],
      icon: `
        <svg class="w-14 h-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M 6.2 14.6 
                   L 5.5 17.8 
                   C 5.3 18.6, 5.9 19.3, 6.8 19.3 
                   L 17.2 19.3 
                   C 18.1 19.3, 18.7 18.6, 18.5 17.8 
                   L 17.8 14.6" />
          <path d="M 8.6 16.4 
                   C 10.6 15.6, 13.4 15.6, 15.4 16.4 
                   C 15.7 16.5, 15.8 16.8, 15.7 17.1 
                   L 15.1 18.1 
                   C 15.0 18.3, 14.7 18.4, 14.4 18.3 
                   C 12.8 17.8, 11.2 17.8, 9.6 18.3 
                   C 9.3 18.4, 9.0 18.3, 8.9 18.1 
                   L 8.3 17.1 
                   C 8.2 16.8, 8.3 16.5, 8.6 16.4 Z" stroke-width="0.7" />
          <line x1="9.6" y1="16.1" x2="9.8" y2="16.6" stroke-width="0.6" />
          <line x1="10.8" y1="15.9" x2="10.9" y2="16.4" stroke-width="0.6" />
          <line x1="12.0" y1="15.8" x2="12.0" y2="16.3" stroke-width="0.6" />
          <line x1="13.2" y1="15.9" x2="13.1" y2="16.4" stroke-width="0.6" />
          <line x1="14.4" y1="16.1" x2="14.2" y2="16.6" stroke-width="0.6" />
          <polygon points="11.75,17.9 12.0,16.55 12.25,17.9" fill="currentColor" stroke="none" />
          <path d="M 4.4 12.1 
                   C 3.2 12.1, 3.2 13.4, 4.4 13.9 
                   C 5.6 14.4, 7.0 14.6, 8.6 14.6 
                   L 15.4 14.6 
                   C 17.0 14.6, 18.4 14.4, 19.6 13.9 
                   C 20.8 13.4, 20.8 12.1, 19.6 12.1 
                   C 19.0 12.1, 18.4 12.5, 17.6 12.8 
                   C 16.8 13.1, 15.8 13.2, 14.6 13.2 
                   L 8.8 13.2 
                   C 7.4 13.2, 6.4 12.8, 5.4 12.3 
                   C 5.0 12.1, 4.7 12.1, 4.4 12.1 Z" />
          <path d="M 10.4 8.3 
                   C 13.2 7.6, 16.6 8.0, 18.4 9.4 
                   C 19.4 10.2, 19.6 11.2, 19.3 12.1" />
          <path d="M 14.4 8.0 
                   C 15.1 10.0, 14.3 12.0, 12.1 13.2" />
          <g transform="translate(7.4, 9.4) rotate(-38)">
            <path d="M -2.7 1.3 
                     C -3.3 1.3, -3.3 0.2, -2.7 0.2 
                     C -3.0 -1.5, -1.7 -3.1, 0.0 -3.1 
                     C 1.7 -3.1, 3.0 -1.5, 2.7 0.2 
                     C 3.3 0.2, 3.3 1.3, 2.7 1.3 
                     C 2.2 2.7, 1.1 3.3, 0.0 3.3 
                     C -1.1 3.3, -2.2 2.7, -2.7 1.3 Z" />
            <path d="M -0.8 -2.3 C -1.3 -2.9, -1.3 -3.7, -0.9 -4.3" />
            <path d="M 0.1 -2.4 C -0.3 -3.0, -0.3 -3.8, 0.1 -4.3" />
            <circle cx="-1.1" cy="-0.2" r="0.32" fill="currentColor" stroke="none" />
            <circle cx="1.1" cy="-0.2" r="0.32" fill="currentColor" stroke="none" />
            <path d="M -0.8 1.1 C -0.4 1.7, 0.4 1.7, 0.8 1.1" />
          </g>
        </svg>
      `
    },
    {
      id: 'wet-flag',
      title: 'WETFLAG',
      subtitle: 'Resuscitation',
      container: '#FEE2E2',
      badge: '#EF4444',
      ink: '#7F1D1D',
      blob: '#DC2626',
      blobPos: blobPositions[6],
      icon: `
        <svg class="w-14 h-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.85" stroke-linecap="round" stroke-linejoin="round">
          <line x1="4.4" y1="3.8" x2="4.4" y2="20.6" stroke-width="0.9" />
          <path d="M 4.4 3.8 
                   C 8.2 2.6, 11.4 5.0, 15.2 3.8 
                   C 17.1 3.2, 18.5 3.4, 19.6 3.8 
                   L 19.6 15.6 
                   C 18.5 15.2, 17.1 15.0, 15.2 15.6 
                   C 11.4 16.8, 8.2 14.4, 4.4 15.6" />
          <g transform="translate(12.0, 9.7) scale(0.54) translate(-12.0, -12.0)">
            <path d="M 6.0 18.6 L 18.0 18.6" stroke-width="1.3" />
            <rect x="6.8" y="16.4" width="10.4" height="2.2" rx="0.4" stroke-width="1.2" />
            <path d="M 6.8 16.4 
                     C 6.8 12.6, 8.2 9.2, 12.0 9.2 
                     C 15.8 9.2, 17.2 12.6, 17.2 16.4" stroke-width="1.2" />
            <path d="M 9.1 14.4 C 9.2 12.6, 10.1 11.2, 11.4 10.8" stroke-width="0.95" />
            <line x1="4.4" y1="13.5" x2="2.6" y2="13.5" stroke-width="1.1" />
            <line x1="6.2" y1="9.6" x2="4.8" y2="8.2" stroke-width="1.1" />
            <line x1="12.0" y1="7.2" x2="12.0" y2="5.4" stroke-width="1.1" />
            <line x1="17.8" y1="9.6" x2="19.2" y2="8.2" stroke-width="1.1" />
            <line x1="19.6" y1="13.5" x2="21.4" y2="13.5" stroke-width="1.1" />
          </g>
        </svg>
      `
    }
  ];

  // Placeholder component for tools not yet implemented
  function ToolPlaceholder({ name, tone, accent, description }: { name: string; tone: string; accent: string; description: string }) {
    return `
      <div class="${tone} rounded-lg p-6 text-center">
        <h3 class="font-display text-card mb-2">${name}</h3>
        <p class="text-body opacity-80">${description}</p>
      </div>
    `;
  }

  onMount(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        window.location.reload();
      });
    }
    return initRouter();
  });
</script>

<div class="flex flex-col min-h-[100dvh] bg-canvas">
  <header class="flex items-center justify-between px-4 py-4 bg-canvas sticky top-0 z-header">
    <div class="flex flex-col">
      <span class="text-xs font-extrabold uppercase tracking-wider ink-secondary">YOUR PAEDIATRIC TOOLKIT</span>
      <a href="#/" class="font-display text-2xl font-bold tracking-tight ink-primary interactive" aria-label="PaedsKit — Home">PaedsKit</a>
    </div>
    <div class="w-12 h-12 rounded-[13px] flex items-center justify-center flex-shrink-0" style="background: #FAF5EC;">
      <img src="/pwa-192x192.png" alt="" class="w-10 h-10" style="scale: 0.9;"/>
    </div>
  </header>

  <main class="flex-1 px-4 py-6 flex flex-col gap-6">
    {#if $currentRoute.route === 'home'}
      <section class="flex-1 flex flex-col gap-4">
        <div class="flex items-center justify-between">
          <h2 class="font-display text-sm font-bold uppercase tracking-wider ink-secondary">AVAILABLE TOOLS</h2>
          <span class="text-xs font-bold ink-secondary">Tap any card</span>
        </div>

        <div class="grid grid-cols-2 gap-4">
          {#each tools as tool}
            <a
              href="#/tools/{tool.id}"
              class="m3-tile relative overflow-hidden flex flex-col justify-between p-4 touch-target"
              aria-label="{tool.title}"
              style="background-color: {tool.container}; color: {tool.ink}; aspect-ratio: 1.08 / 1;"
            >
              <!-- Decorative blobs -->
              <div class="tile-blob-1" style="background-color: {tool.blob}; top: {tool.blobPos.blob1.top}; right: {tool.blobPos.blob1.right}; left: {tool.blobPos.blob1.left}; bottom: {tool.blobPos.blob1.bottom};"></div>
              <div class="tile-blob-2" style="background-color: {tool.blob}; bottom: {tool.blobPos.blob2.bottom}; right: {tool.blobPos.blob2.right}; left: {tool.blobPos.blob2.left}; top: {tool.blobPos.blob2.top};"></div>

              <!-- Icon pill (top-left) -->
              <div
                class="m3-icon-pill w-16 h-16 flex items-center justify-center shrink-0 relative z-10 shadow-xs"
                style="background-color: {tool.badge}; color: {tool.ink}; border-radius: 24px;"
              >
                {@html tool.icon}
              </div>

              <!-- Title + subtitle (bottom-left) -->
              <div class="relative z-10 text-left">
                <div class="font-display text-sm font-bold leading-tight tracking-tight">{tool.title}</div>
                <div class="text-xs font-bold opacity-80 mt-0.5 truncate">{tool.subtitle}</div>
              </div>
            </a>
          {/each}
        </div>
      </section>

      <section class="bg-container-low rounded-lg p-4 border-l-4" style="border-left-color: var(--tone-sky-accent);">
        <div class="flex items-start gap-3">
          <svg class="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--tone-sky-ink);">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4" />
            <path d="M12 8h.01" />
          </svg>
          <div class="text-body ink-secondary">
            <p class="font-medium ink-primary mb-1">Your data stays on this device</p>
            <p>All calculations and saved entries are stored locally in your browser. Nothing is sent to any server. Clear data anytime from Settings.</p>
          </div>
        </div>
      </section>
    {:else if $currentRoute.route === 'tools/maintenance-fluids'}
      {@html ToolPlaceholder({ name: 'Maintenance Fluids Calculator', tone: 'tone-mint', accent: 'accent-mint', description: 'Holliday-Segar method with electrolyte additives. Coming soon.' })}
    {:else if $currentRoute.route === 'tools/neonatal-jaundice'}
      {@html ToolPlaceholder({ name: 'Neonatal Jaundice Management', tone: 'tone-sky', accent: 'accent-sky', description: 'Bilirubin thresholds, phototherapy & exchange criteria. Coming soon.' })}
    {:else if $currentRoute.route === 'tools/bp-percentile'}
      {@html ToolPlaceholder({ name: 'Blood Pressure Percentile', tone: 'tone-pink', accent: 'accent-pink', description: 'Age/sex/height-adjusted systolic & diastolic percentiles. Coming soon.' })}
    {:else if $currentRoute.route === 'tools/growth-charts'}
      {@html ToolPlaceholder({ name: 'Growth Charts', tone: 'tone-lavender', accent: 'accent-lavender', description: 'WHO/CDC percentiles, z-scores, growth velocity. Coming soon.' })}
    {:else if $currentRoute.route === 'tools/paracetamol-overdose'}
      {@html ToolPlaceholder({ name: 'Paracetamol Overdose Management', tone: 'tone-peach', accent: 'accent-peach', description: 'Rumack-Matthew nomogram, NAC dosing protocols. Coming soon.' })}
    {:else if $currentRoute.route === 'tools/weight-loss'}
      {@html ToolPlaceholder({ name: 'Percentage Weight Loss', tone: 'tone-yellow', accent: 'accent-yellow', description: 'Newborn weight change tracking & clinical thresholds. Coming soon.' })}
    {:else if $currentRoute.route === 'tools/wet-flag'}
      {@html ToolPlaceholder({ name: 'WETFLAG Emergency', tone: 'tone-critical', accent: 'accent-critical', description: 'Paediatric resuscitation drug doses & equipment sizing. Coming soon.' })}
    {:else if $currentRoute.route === 'settings'}
      <SettingsPage />
    {/if}
  </main>

  <footer class="px-4 py-4 bg-container border-t" style="border-color: var(--surface-container-low);">
    <p class="text-caption ink-muted text-center">Paediatrics Toolkit — Clinical reference only. Not a substitute for clinical judgement.</p>
  </footer>
</div>

<style>
  /* Material You Tile Physics - matches reference design */
  .m3-tile {
    border-radius: 28px;
    position: relative;
    overflow: hidden;
    border: none;
    transition:
      transform 0.32s cubic-bezier(0.34, 1.56, 0.64, 1),
      background-color 0.25s ease,
      filter 0.25s ease;
  }

  .m3-tile:active {
    transform: scale(0.94);
    transition-duration: 0.12s;
  }

  .m3-icon-pill {
    border-radius: 20px;
    transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  /* Decorative blobs inside tiles */
  .tile-blob-1 {
    position: absolute;
    right: -16px;
    top: -16px;
    width: 72px;
    height: 72px;
    border-radius: 42% 58% 70% 30% / 45% 45% 55% 55%;
    opacity: 0.28;
    pointer-events: none;
    transition: transform 0.4s ease;
  }

  .tile-blob-2 {
    position: absolute;
    right: 14px;
    bottom: -18px;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    opacity: 0.2;
    pointer-events: none;
  }

  /* Focus styles for accessibility */
  .m3-tile:focus-visible {
    outline: 3px solid var(--accent, var(--tone-sky-accent));
    outline-offset: 3px;
  }

  .m3-tile:hover {
    transform: translateY(-4px) scale(1.03);
  }

  .m3-tile:hover .m3-icon-pill {
    transform: rotate(-6deg) scale(1.08);
  }

  .m3-tile:hover .tile-blob-1 {
    transform: rotate(18deg) scale(1.12);
  }
</style>
