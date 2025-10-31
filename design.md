# AudioAnalyzer Pro - Design System

## Design Philosophy

### Visual Language
- **Professional Audio Tool Aesthetic**: Dark, sophisticated interface that evokes professional studio environments
- **Windows 11 Integration**: Modern, clean design language with subtle transparency effects and rounded corners
- **High-Contrast Readability**: Essential for extended studio sessions with optimal text contrast ratios
- **Minimal Cognitive Load**: Information hierarchy that prioritizes critical audio data and controls

### Color Palette
- **Primary Background**: Deep charcoal (#1a1a1a) with subtle texture
- **Secondary Surfaces**: Darker panels (#0f0f0f) for controls and analysis areas  
- **Accent Colors**: 
  - Electric blue (#00a8ff) for primary actions and active states
  - Amber (#ffb700) for warnings and energy indicators
  - Green (#00d4aa) for success states and harmonic matches
  - Red (#ff4757) for errors and high-energy segments
- **Text Colors**: 
  - Primary text: #ffffff (high contrast)
  - Secondary text: #b8b8b8 (medium contrast)
  - Muted text: #6c6c6c (low contrast for metadata)

### Typography
- **Display Font**: "Inter" - Clean, modern sans-serif for UI elements and controls
- **Monospace Font**: "JetBrains Mono" - For technical data (BPM, key signatures, timestamps)
- **Hierarchy**: 
  - Large headers: 24px, bold
  - Section titles: 18px, medium
  - Body text: 14px, regular
  - Technical data: 12px, monospace

## Visual Effects & Animation

### Core Libraries Integration
- **Anime.js**: Smooth transitions for UI state changes and parameter adjustments
- **ECharts.js**: Real-time audio visualization and energy curve displays
- **p5.js**: Interactive waveform displays and stem separation visualizations
- **Matter.js**: Physics-based animations for drag-and-drop interactions
- **Pixi.js**: High-performance audio visualization and particle effects
- **Splitting.js**: Text animations for track titles and metadata
- **Typed.js**: Dynamic text updates for analysis results

### Animation Principles
- **Subtle Motion**: All animations respect the 60fps target for smooth audio workflow
- **Functional Animation**: Every animation serves a purpose (feedback, state indication, guidance)
- **Reduced Motion Support**: Respects user preferences for reduced motion
- **Audio-Synchronized**: Visual feedback synchronized with audio playback where appropriate

### Header Effects
- **Animated Waveform Background**: Subtle, low-opacity waveform visualization behind main content
- **Gradient Flow**: Dynamic gradient that responds to audio analysis activity
- **Particle System**: Floating audio-reactive particles using p5.js

### Interactive Elements
- **Hover States**: Subtle glow effects on interactive elements
- **Active States**: Pronounced visual feedback for engaged controls
- **Loading States**: Smooth progress indicators with audio-themed iconography
- **Drag Feedback**: Visual feedback for drag-and-drop operations with physics-based motion

### Data Visualization
- **Waveform Displays**: High-contrast, color-coded waveforms with transient detection
- **Energy Curves**: Smooth gradient curves showing track energy over time
- **Stem Visualization**: Four-channel stem separation with individual color coding
- **Harmonic Analysis**: Circular Camelot wheel visualization for key compatibility

### Background & Atmosphere
- **Continuous Dark Theme**: Consistent dark background throughout all sections
- **Subtle Texture**: Very low-opacity noise texture to reduce eye strain
- **Depth Layering**: Multiple z-index layers creating visual depth without distraction
- **Focus States**: Subtle highlighting to draw attention to active analysis or mixing areas