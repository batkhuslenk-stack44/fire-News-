# **App Name**: ITGELIIN GAL

## Core Features:

- Secure User Authentication & Authorization: User registration, login, password reset using Firebase Authentication. Manages user profiles and `isAdmin` roles within the Firestore 'users' collection to control content access and administrative functions.
- Dynamic News Portal & Admin Management: Publish, read, edit, and delete news articles with integrated Cloudinary image uploads. All articles are publicly accessible, with administrative features requiring 'isAdmin' privileges to manage content.
- Worship Media Library with Global Player: Browse lists of worship songs and audiobooks stored in Firebase. Includes a persistent global audio player for seamless playback across the application, leveraging Firebase Storage for audio files.
- Community Prayer Board: Users can post new prayer requests, view, like, and comment on existing prayers. Implements Firebase security rules to ensure authenticated users can post and delete their own entries.
- Community Testimonies Feed: Allows authenticated users to share their testimonies and comment on others' posts. Supports rich content for storytelling with Firebase data storage.
- Comprehensive Church Directory: A directory where authenticated users can register and manage their church's profile, including name, description, activities, address, and an image, with public viewing access.

## Style Guidelines:

- Primary color: A profound, rich indigo blue (#1B3395) for depth and solemnity, embodying the 'Fire of Faith' in a deep space context.
- Background color: A very dark, subtly bluish-black (#0A0A0D), creating the immersive 'deep space' canvas, derived from the primary's hue.
- Accent color: A vivid celestial blue (#33DBF6), analogous to the primary, to highlight interactive elements and signify a guiding light within the vastness.
- Custom CSS variables for theming: --bg-color, --text-color, --text-muted, --accent-color, --border-color, --card-bg, --nav-bg, supporting both dark and a soft white-blue light mode palette (e.g., #f8fafc background, #0ea5e9 accent).
- Headings (h1-h4) will use 'Playfair Display' (serif) for a sophisticated editorial feel. Body text will use 'Inter' (sans-serif) for legibility and a modern look. Note: currently only Google Fonts are supported.
- Utilize clear, thematic icons for navigation, such as celestial or faith-based symbols, and intuitive utility icons for actions like theme switching (☀️/🌙), media controls, and moderation.
- A responsive, mobile-first design employing CSS grid for layout, which collapses for smaller screens. Distinct header, mobile-specific bottom navigation, and a global audio player are strategically positioned with appropriate z-indexes.
- Glassmorphism cards in dark mode with blurred, semi-transparent backgrounds provide a futuristic, deep-space interface for content presentation.
- All text content, including empty state messages and notifications, will be presented in Mongolian.
- Dynamic dark mode experience with an animated starry sky effect, using CSS radial-gradients and a 'spaceTwinkle' keyframe animation on a `body::before` pseudo-element (brightness filter).
- Micro-animations enhance user interaction, including subtle hover lifts (translateY), fadeIn effects for content loading, and a spinning loading animation (`spin` keyframe).
- The theme toggle dynamically switches between light and dark modes by adding/removing a 'dark-mode' class to the body element, with the preference persistently stored in localStorage.