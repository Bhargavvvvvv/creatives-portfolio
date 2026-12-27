---
name: Bhargav Joshi
description: A working silver MiniDV camcorder plays Bhargav’s introduction.
colors:
  ink: "#151619"
  muted: "#66686c"
  paper: "#f3f4f4"
  blue: "#1246c8"
  red: "#fa4225"
  white: "#ffffff"
  cinema: "#0d0e10"
  panel: "#f8f8f7"
typography:
  identity:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "clamp(22px, 1.76vw, 38px)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.04em"
  navigation:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "clamp(15px, 1.12vw, 24px)"
    fontWeight: 700
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 550
    lineHeight: 1.5
  readout:
    fontFamily: "DM Mono, monospace"
    fontSize: "clamp(13px, 1vw, 20px)"
    fontWeight: 400
  invitation:
    fontFamily: "Caveat, cursive"
    fontSize: "3.2cqw"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
rounded:
  contact: "4em"
  dialog: "18px"
  preview: "5px"
spacing:
  pad: "clamp(24px, 4vw, 112px)"
  head: "clamp(92px, 12svh, 155px)"
  deck: "clamp(138px, 17svh, 210px)"
components:
  about:
    typography: "{typography.navigation}"
    textColor: "{colors.ink}"
    padding: "10px 0"
  contact:
    typography: "{typography.navigation}"
    textColor: "{colors.white}"
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.contact}"
    padding: "0.8em 1.24em"
  contact-hover:
    backgroundColor: "{colors.blue}"
  invitation:
    typography: "{typography.invitation}"
    textColor: "{colors.blue}"
  transport:
    textColor: "{colors.ink}"
  readout:
    typography: "{typography.readout}"
    textColor: "{colors.muted}"
  timeline:
    height: "54px"
  dialog:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.dialog}"
    width: "min(490px, 92vw)"
    padding: "28px"
---

# Design System: Bhargav Joshi

## Overview

**Creative North Star: "A personal MiniDV camcorder"**

A silver camcorder sits in a pool of studio light. A strip of tape carries Bhargav’s name. His portrait fills the flip-out LCD against the Stockholm skyline.

The camera doubles as the player. A handwritten arrow points to the play key. Press it and the same screen plays the introduction, with a precise timeline along the bottom of the page.

**Key Characteristics**
- Brushed silver, worn tape and a blue star
- A portrait framed by viewfinder markings
- Compact controls at the edges of an open stage

## Colors

A white radial glow fades to cool gray over the paper base. Ink anchors the header and controls. Muted gray marks secondary times. Cobalt connects the handwritten cue, hover states, current chapter and keyboard focus. Red tracks playback and echoes the recording light. Enlarged playback uses a near-black surround, white controls and pale blue focus.

## Typography

Manrope gives the name a tight, heavy silhouette. Use lighter weights for the role and biography. DM Mono keeps the Stockholm clock, LCD markings and playback times aligned. Set “Play intro” in Caveat and scale it with the camera.

## Layout

Center the camera between the header and the playback deck. Its desktop width is capped by 66vw, available height and 1700px, subject to a minimum width. The header and deck share their outer inset.

At 1000px and below the clock disappears. At 760px the camera spans 89vw and the filename and time move above the ruler. At 520px the camera spans 93vw, tilts to −5° and the contact link loses its fill. Short landscape screens use a shallower header and deck. Playing from the cover opens the enlarged view at widths up to 760px or heights up to 570px.

## Elevation & Depth

Two blurred ellipses and a soft drop shadow ground the camera. An inset shadow and fine scan lines give the LCD depth. The preview floats above the ruler. Dialogs cast a wider shadow over an 8px backdrop blur.

## Shapes

Preserve the 1881 × 836 camera image and align the LCD and button targets to it by percentage. The display has slightly rounded corners that square off when enlarged. Keep the contact link pill-shaped on desktop and the transport icons unboxed.

## Components

- **Cover and playback.** Clip IMG_4992.JPG over Stockholm. The LCD, handwritten cue and physical play key all start the film. Hide the cue and viewfinder markings when footage appears.
- **Camera controls.** The tape opens About and Eject opens chapters. The star cycles through Original, Mono, Warm film and Cyanotype. Starting footage from the cover restores Original.
- **Deck.** Label the ruler every five seconds. A red needle follows the range input. Show a frame preview while scrubbing. Keep previous, play or pause, and next centered, with sound and viewing size on the right.
- **Dialogs.** Pause playback on open. Pair each chapter thumbnail with its title and timestamp. About pairs the portrait with a short biography and email link.

## Do's and Don'ts

### Do
- **Do** keep the play arrow aligned with its key at every width.
- **Do** preserve visible keyboard focus and the separate playback controls below the camera.

### Don't
- **Don't** cover the portrait with a central play button.
- **Don't** run camera tilt, skyline drift or decorative animation when reduced motion is requested.
