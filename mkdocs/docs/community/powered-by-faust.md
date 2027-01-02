---
toc_depth: 2
---

# Powered By Faust

Faust runs in commercial hardware and software, in open-source plugins and instruments, in the browser, in research labs and on stage. This page lists the projects we know of, by category. Is yours missing? [Tell us](https://github.com/grame-cncm/faustwebsite/issues).

<div class="pbf-chips">
<a class="badge badge-pill badge-light" href="#hardware-and-embedded">Hardware and embedded <span class="text-muted">63</span></a>
<a class="badge badge-pill badge-light" href="#plugins-and-effects">Plugins and effects <span class="text-muted">88</span></a>
<a class="badge badge-pill badge-light" href="#instruments-and-synthesizers">Instruments and synthesizers <span class="text-muted">50</span></a>
<a class="badge badge-pill badge-light" href="#applications-and-daws">Applications and DAWs <span class="text-muted">29</span></a>
<a class="badge badge-pill badge-light" href="#web-and-webassembly">Web and WebAssembly <span class="text-muted">39</span></a>
<a class="badge badge-pill badge-light" href="#live-coding-languages-and-patchers">Live coding, languages and patchers <span class="text-muted">63</span></a>
<a class="badge badge-pill badge-light" href="#games-engines-and-xr">Games, engines and XR <span class="text-muted">13</span></a>
<a class="badge badge-pill badge-light" href="#developer-tools-and-integrations">Developer tools and integrations <span class="text-muted">58</span></a>
<a class="badge badge-pill badge-light" href="#ai-assisted-faust">AI-assisted Faust <span class="text-muted">12</span></a>
<a class="badge badge-pill badge-light" href="#music-and-art">Music and art <span class="text-muted">19</span></a>
<a class="badge badge-pill badge-light" href="#research-and-academia">Research and academia <span class="text-muted">31</span></a>
<a class="badge badge-pill badge-light" href="#education">Education <span class="text-muted">10</span></a>
</div>

<div class="pbf-filterbar"><input id="pbf-filter" class="form-control" type="search" placeholder="Filter the projects: name, author, platform, library…"><button id="pbf-commercial" class="btn btn-outline-success" type="button" aria-pressed="false">Commercial only <span class="badge badge-light pbf-count"></span></button></div>

## Featured

<div class="pbf-featured">
<a class="pbf-card" href="#valve-steam-deck"><img src="img/steam-deck.jpg" alt="The Steam Deck seen from the front"><strong>Valve Steam Deck</strong><span>Faust tunes the speakers and microphone of SteamOS, through PipeWire, on millions of handhelds.</span></a>
<a class="pbf-card" href="#expert-sleepers-disting-nt"><img src="img/distingNT.jpg" alt=""><strong>Expert Sleepers disting NT</strong><span>A best-selling Eurorack module with a Faust-to-plugin toolchain in its firmware.</span></a>
<a class="pbf-card" href="#daisy-based-audio-boards"><img src="img/daisy.png" alt=""><strong>Electrosmith Daisy</strong><span>The reference embedded audio platform, with faust2daisy and a family of pedals built on it.</span></a>
<a class="pbf-card" href="#bela"><img src="img/bela.jpg" alt=""><strong>Bela</strong><span>Ultra-low-latency maker platform used in research and instrument design worldwide.</span></a>
<a class="pbf-card" href="#mod-audio"><img src="img/mod-audio.jpg" alt=""><strong>MOD Audio</strong><span>Guitar pedal ecosystem whose plugin builder accepts Faust.</span></a>
<a class="pbf-card" href="#norns"><img src="img/norns.jpg" alt="The grey norns sound computer"><strong>monome norns</strong><span>The crone mixer's reverb and compressor of this community sound computer are Faust programs.</span></a>
<a class="pbf-card" href="#moforte-geoshred"><img src="img/geo.jpg" alt=""><strong>moForte GeoShred</strong><span>Award-winning physical-modeling instrument for iOS, its engine written in Faust.</span></a>
<a class="pbf-card" href="#hise"><img src="img/faust_hise.png" alt=""><strong>HISE</strong><span>Widely used open-source instrument framework with Faust integrated in its DSP network.</span></a>
<a class="pbf-card" href="#guitarix"><img src="img/guitarix.jpg" alt=""><strong>Guitarix</strong><span>The long-standing Linux guitar amp suite, its processing engine written in Faust.</span></a>
<a class="pbf-card" href="#jacktrip"><img src="img/jacktrip.png" alt=""><strong>JackTrip</strong><span>Network music performance system; its compressor, limiter and reverb are Faust programs.</span></a>
<a class="pbf-card" href="#sfizz"><img src="img/sfizz.png" alt=""><strong>sfizz</strong><span>SFZ sampler used across the open-source audio world, with Faust filters and effects.</span></a>
<a class="pbf-card" href="#zrythm"><img src="img/zrythm.png" alt=""><strong>Zrythm</strong><span>Open-source DAW whose built-in effects and synth are written in Faust.</span></a>
<a class="pbf-card" href="#supercollider-sc3-plugins"><img src="img/sc3-plugins.jpg" alt="Block diagram of the Greyhole reverb"><strong>SuperCollider sc3-plugins</strong><span>The community UGen collection of SuperCollider includes Faust-generated reverbs and Ambisonics.</span></a>
<a class="pbf-card" href="#cor-ucor"><img src="img/ucor.jpg" alt=""><strong>μcor</strong><span>Browser modular studio with Faust modules and a Faust block compiled by faustwasm.</span></a>
<a class="pbf-card" href="#gain-fx"><img src="img/gain-fx.jpg" alt=""><strong>gAIn FX</strong><span>Commercial Mac pedalboard where AI writes the pedals in Faust, compiled with libfaust.</span></a>
</div>

## Project World Map

To illustrate the global impact of Faust, a world map showcases all the significant projects using the language. This map highlights the geographical distribution and diversity of applications, reflecting the widespread adoption and influence of Faust in the audio processing community.

<div id="map" style="height: 400px;"> </div>

<p id="map-stats"></p>

## Hardware and embedded

Pedals, Eurorack modules, synthesizers, boards and firmware that run Faust code.

### Ableton Move via Schwung

Schwung runs custom modules on the Ableton Move groovebox; these projects bring Faust instruments to it.

#### [CHONK for Schwung](https://github.com/legsmechanical/schwung-chonk)

[CHONK for Schwung](https://github.com/legsmechanical/schwung-chonk) (GPL-3.0) brings the Faust physical model of an electric bass from Punk Labs' [OneTrick CHONK](#onetrick-chonk) to the Ableton Move, through Schwung. The bass model is Punk Labs' Faust code: one modeled string with bridge and nut terminations, a pickup partway along it, a finger pluck and a noise transient, regenerated to C++ by the Faust compiler and cross-compiled for the Move. A hard note rings differently because the string is hit harder, and very hard notes slap. The port asks players to buy the original plugin.

#### [moveforge](https://github.com/m-dwyer/moveforge)

<div><a href="https://m-dwyer.github.io/moveforge/"><img width="60%" class="mx-auto d-block" src="img/moveforge.png"></a> </div>

A local development harness for building custom Schwung modules for the Ableton Move groovebox. Each module compiles from the same DSP source to both a `.so` for the device (aarch64 Linux) and a `.wasm` for the browser via Emscripten, using the same int16 conversion as Move so local auditioning matches the hardware. Modules can be authored in plain C or in Faust: the Faust ones, a reference synth voice, a stereo delay, a morphing state-variable filter, and a drive/tone FX, compile to checked-in C, so cloning and building the repo needs no Faust toolchain, only editing the `.dsp` sources does. A [live browser demo](https://m-dwyer.github.io/moveforge/) runs all the modules, Faust-authored ones included, compiled to WebAssembly.

#### [SIMIAN for Schwung](https://github.com/legsmechanical/schwung-simian)

[SIMIAN for Schwung](https://github.com/legsmechanical/schwung-simian) (GPL-3.0) brings the Faust drum synthesizer of Punk Labs' [OneTrick SIMIAN](#onetrick-simian) to the Ableton Move, through Schwung, as the same developer did with [CHONK](#chonk-for-schwung). Ten drums on sixteen pads are built from one voice, an oscillator that morphs from a triangle to a struck cymbal, filtered noise and a click, swept by an envelope, so that a whole kit is 190 values and no samples. The drum engine is Punk Labs' Faust code, and the port asks players to buy the original plugin.

### [Ananas](https://github.com/hatchjaw/ananas-client)

<div><a href="https://github.com/hatchjaw/ananas-client"><img width="45%" class="mx-auto d-block" src="img/ananas.jpg" alt="Teensy 4.1 board with audio adaptor and ribbon-cabled Ethernet jack, the networked audio client module"></a> </div>

[Ananas](https://github.com/hatchjaw/ananas-client) by Tommy Rushton, author of [teensy-wfs](#teensy-wfs), is a lightweight system for time-sensitive networked audio (GPL-3.0): Teensy 4.1 boards with Ethernet and audio add-ons, synchronized to under a microsecond by the IEEE 1588 Precision Time Protocol over a wired network, and fed by an [audio server](https://github.com/hatchjaw/ananas-server) and DAW plugins. Audio processing on the boards can be written in Faust: a `faust2ananas` script compiles a Faust program to a class of the client's audio processor interface, and the distributed wave field synthesis module chains the network client with a Faust WFS program in which each board renders the sources for its own pair of loudspeakers.

### [Arduino Audio Tools](https://github.com/pschatzmann/arduino-audio-tools)

Some basic header-only C++ classes that can be used for Audio Processing provided as Arduino Library. A simple Interface class to use Faust with Arduino Audio Tools [is provided](https://www.pschatzmann.ch/home/2022/04/22/using-faust-dsp-with-my-arduino-audio-tools/). Code can be written [using Faust](https://github.com/pschatzmann/arduino-audio-tools/wiki/Examples#faust-dsp).

### [BELA](http://bela.io/)

<a href="http://bela.io/"><img class="mx-auto d-block" src="img/bela.jpg"></a>

<span class="badge badge-success">Commercial</span> Bela is a maker platform for creating beautifully responsive audio and interactive applications. Designed for artists, musicians, researchers and makers, Bela brings the power of ultra-low latency interactive audio and sensors to your digital projects. It can be [programmed with Faust](https://learn.bela.io/using-bela/languages/faust-experimental/).

### [Chameleon Studio](https://chameleon-studio-iota.vercel.app)

<div><a href="https://chameleon-studio-iota.vercel.app"><img width="55%" class="mx-auto d-block" src="img/chameleon-studio.jpg" alt="Chameleon Studio in the browser: the Daisy Seed 3 pedal showing a Klon Centaur stage on its display with three knobs, four patches, and a signal chain of Klon Centaur, Tape Delay and Dattorro Plate Reverb"></a> </div>

[Chameleon Studio](https://chameleon-studio-iota.vercel.app) by Allen Sulzen ([repository](https://github.com/allensulzen/chameleon-studio)) is a browser-based patch builder, Faust effect library and WebUSB firmware flasher for the Chameleon guitar and drum machine multi-effects pedal, built on the Electro-Smith Daisy Seed. Every effect is a mono Faust program: 269 of them, among which 31 written for the pedal, including a Klon Centaur model, and about 160 circuit simulations ported from [guitarix](https://github.com/brummer10/guitarix). A patch chains up to seven effects, three of whose parameters go to the pedal's knobs. The same Faust code is compiled in the browser with [faustwasm](https://github.com/grame-cncm/faustwasm) for the preview, read for its sliders to build the effect catalog, and compiled to C++ for libDaisy with Faust's Daisy architecture for the firmware, which the page flashes over WebUSB.

### Critter & Guitari

[Critter & Guitari](https://www.critterandguitari.com) instruments run Pure Data and Faust patches that users can modify or write.

#### [201 Musical Synthesizer](https://www.kickstarter.com/projects/critterandguitari/201-musical-synthesizer)

<div><a href="https://www.kickstarter.com/projects/critterandguitari/201-musical-synthesizer"><img width="60%" class="mx-auto d-block" src="img/201-musical-synthesizer.png"></a>  </div>

<span class="badge badge-success">Commercial</span> We’re Critter & Guitari and we’re happy to announce our newest synthesizer: the 201! If you’re familiar with our other musical instruments such as the Pocket Piano, Organelle, Bolsa Bass, or Kaleidoloop, we hope you’ll see that the 201 fits right in with them: the 201 is fun, portable, and packed with a medley of musical magic!

Inside, the 201 uses a combination of Pure Data and Faust musical programming environments. Users are invited to modify or create new sound engines!

#### [Organelle](https://www.critterandguitari.com/organelle)

<div><a href="https://www.critterandguitari.com/organelle"><img width="70%" class="mx-auto d-block" src="img/organelle.jpg"></a>  </div>

<span class="badge badge-success">Commercial</span> The Organelle makes it easy to explore new sounds and experiment with new ways of making music. It combines playful and intuitive controls with a powerful and flexible sound engine. The result is an instrument that is limitless in musical possibility and a joy to play.

At the heart of the Organelle's sound engine is a robust computer that runs patches. A patch allows the instrument to take on different forms. Onboard hardware for sound input and output and mappable knobs, keys and buttons enable patches to synthesize, sample, effect, and anything in between!

The Organelle can be programed with Faust as explained [here](https://forum.critterandguitari.com/t/faustgen-for-max7/1586) and with this [PD external using Faust](https://forum.critterandguitari.com/t/playing-patching-with-pd-and-organelle/8260/7).

#### [polyBLEP HOLE](https://patchstorage.com/polyblep-hole/)

<div><a href="https://patchstorage.com/polyblep-hole/"><img width="50%" class="mx-auto d-block" src="img/polyblep-hole.jpg"></a> </div>

A Faust collection of externals for Pure Data stuck together on the [Organelle](https://www.critterandguitari.com/organelle). The polyBLEPs are the work of Jacek Wieczorek.
v1.1 triples the oscillators as sounded a bit thin. The greyhold reverb is immense.

### [Daisy based audio boards](https://www.electro-smith.com/daisy)

<div><a href="https://www.electro-smith.com/daisy"><img width="35%" class="mx-auto d-block" src="img/daisy.png"></a>  </div>

<span class="badge badge-success">Commercial</span> Daisy is an embedded platform for music. It features everything you need for creating high fidelity audio hardware devices. Just plug in a USB cable and start making sound! No soldering required. It can be programed with Faust using the [faust2daisy](https://github.com/grame-cncm/faust/tree/master-dev/architecture/daisy) tool.

### [Drum Module](https://github.com/andreaco/miosix-faust)

<div><a href="https://github.com/andreaco/miosix-faust"><img width="50%" class="mx-auto d-block" src="img/drum-module.jpeg"></a>  </div>

This project aims at integrating a digital drum synthesizer [using Faust](https://github.com/andreaco/miosix-faust) and Miosix real time OS on an STM32F407VG Discovery Board. To do this, a user interface by means of buttons, sliders, encoders, and an LCD has been implemented to control the synthesizer. Moreover, a serial MIDI input port has been added in order to control the synthesizer externally by using an external sequencer or controller.

### [DSPedal](https://github.com/jmiskovic/DSPedal)

<div><a href="https://github.com/jmiskovic/DSPedal"><img width="50%" class="mx-auto d-block" src="img/DSPedal.png"></a>  </div>

DSPedal is a custom hardware platform for real-time sound effects. It is operated by few knobs, external expression pedal, couple of buttons and a small graphical LCD.

Processing effect is written in Faust programming language and compiled into C code. So far the Cortex M4 core clocked at 204 MHz has proven to be capable of executing relatively complex effects like wah, but effect-chaining quickly reaches the limits of processing power.

### [Elk Audio OS](https://www.elk.audio)

<div><a href="https://www.elk.audio"><img width="55%" class="mx-auto d-block" src="img/elk-audio.jpg"></a>  </div>

<span class="badge badge-success">Commercial</span> Elk is an Audio Operating System developed from the ground up to deliver real time audio performances in embedded systems and remote networks. It can run on [several hardware](https://www.elk.audio/architecture). Faust can be used to [generate VST2 plugins](https://forum.elk.audio/t/writing-plugins-for-elk-using-faust/175) to run on the plaform.

### [ER-301 Sound Computer](http://www.orthogonaldevices.com/er-301.html)

<div><a href="http://www.orthogonaldevices.com/er-301.html"><img width="40%" class="mx-auto d-block" src="img/er-301.png"></a>  </div>

<span class="badge badge-success">Commercial</span> The ER-301 is a voltage-controllable canvas for digital signal processing algorithms. It can be programed with Faust using the [faust2er301](https://github.com/ljwall/faust2er301) tool and some units [are developed here](https://github.com/ljwall/er-301-units). Note that it is still a WIP, read the [discussion here](http://web.archive.org/web/20230128012706/https://forum.orthogonaldevices.com/t/using-faust-for-er-301-dsp-development/5890) (archived copy).

### [ESP32-S3 SuperMini Audio Kit](https://github.com/willbearfruits/esp32-s3-supermini-kit)

<div><a href="https://github.com/willbearfruits/esp32-s3-supermini-kit"><img width="45%" class="mx-auto d-block" src="img/esp32-s3-supermini-audio-kit.jpg" alt="3D render of the Audio Kit S3 handheld in a translucent case, with joystick, OLED screen, rotary encoder, microphone, USB-C and line-out jack"></a> </div>

[ESP32-S3 SuperMini Audio Kit](https://github.com/willbearfruits/esp32-s3-supermini-kit) (MIT) is an open-source, solderless, 3D-printable handheld built around the ESP32-S3 SuperMini, with a microphone, stereo line output, an OLED display, an encoder and a joystick, and an illustrated assembly guide. Its firmware applications include a step sequencer and sampler, a looper, and a Faust showcase that sends the microphone through seven Faust programs: Zita reverb, pitch shifter, wah, amp simulation, flanger, compressor and a pitch-following synth. The effects and the sequencer's synth voice are written in Faust and compiled to C++ classes for the chip.

### [ESP32 Wrover E/IE audio dev board](https://github.com/joelucedo/ESP32-Wrover-E_IE-audio-dev-board)

<div><a href="https://github.com/joelucedo/ESP32-Wrover-E_IE-audio-dev-board"><img width="40%" class="mx-auto d-block" src="img/Wrover.jpg"></a> </div>

This ESP32 audio development board by [joelucedo](https://github.com/joelucedo) was designed to play with Faust. The repository holds the hardware only, with no license stated: KiCad files, Gerbers, schematic and bill of materials. The board has an ESP32-WROVER-IE module (16 MB flash, 8 MB PSRAM), a WM8978 audio codec with microphone, line, speaker and headphone connections, MIDI in, out and thru, a 16-channel multiplexer and a microSD socket. There is no Faust code in the repository: the board was tested with the ESP32 Arduino core, and its README points to the [Faust ESP32 tutorial](https://faustdoc.grame.fr/tutorials/esp32/), whose `faust2esp32` script generates a DSP object together with a driver for this WM8978 codec (`-wm8978`).

### [eurorack-blocks](https://github.com/ohmtech-rdi/eurorack-blocks)

<div><a href="https://github.com/ohmtech-rdi/eurorack-blocks"><img width="20%" class="mx-auto d-block" src="img/eurorack-blocks.png"></a>  </div>

The eurorack-blocks project allows to develop your own custom Eurorack module for either prototyping or fun in the comfort of your day-to-day IDE with the C++ or [Faust language](https://github.com/ohmtech-rdi/eurorack-blocks/tree/main/samples/faust), or using the Cycling '74 Max environment, testing and debugging in a virtual Eurorack environment, and when ready, to auto-magically generate all the needed files to manufacture the eurorack module for you to use in a real Eurorack modular system.

### [Expert Sleepers — disting NT](https://www.expert-sleepers.co.uk/distingNT.html)

<div><a href="https://www.expert-sleepers.co.uk/distingNT.html"><img width="35%" class="mx-auto d-block" src="img/distingNT.jpg"></a> </div>

<span class="badge badge-success">Commercial</span> The disting NT Eurorack module now supports native C++ plug-ins and includes a toolchain to convert Faust programs into disting NT plug-ins (added in firmware v1.7.0). [Public demos show Faust DSP](https://www.youtube.com/watch?v=ZYjecU0lOyw) (e.g., the “Greyhole” reverb) running on the module, opening a path for fast prototyping and deployment of Faust effects/instruments in hardware. Other examples are the [CZ Dual Oscillator](https://github.com/thorinside/czd_osc) and [HCl](https://github.com/thorinside/hcl), a resonant lowpass filter inspired by the TB-303 and written in a single Faust file, both by [Neal Sanche](https://nosuch.dev).

### [FASELUNARE Microcosmos](http://www.faselunare.com)

<a href="http://www.faselunare.com/products/instruments/microcosmos"><img width="55%" class="mx-auto d-block" src="img/microcosmos.png"></a>

<span class="badge badge-success">Commercial</span> Microcosmos is a small open-source electronic board, developed by ​Faselunare (Italy), aimed at prototyping electronic musical instruments and learning electronics, microcontroller programming and audio DSP, and programmable with Faust. A demo video of the project can be [seen here](https://www.youtube.com/watch?v=bsdKUMoJwOM). The project has been [presented at ADC21](https://www.youtube.com/watch?v=lvg6iM8aBaY).

### [faustilogue](https://github.com/nick8325/faustilogue)

faustilogue by [Nick Smallbone](https://smallbone.se/) (no license stated) converts Faust programs into custom oscillators for KORG's minilogue xd, prologue and NTS-1 (nutekt digital), built with the [logue SDK](https://www.korg.com/fr/products/synthesizers/minilogue_xd/sdk.php). Its Python script `faust2logue` runs the Faust compiler with its own architecture file, `src/logue.arch`, and a replacement math file (`-fm src/fastmath.cpp`), reads the JSON description of the program and maps sliders by their label: `freq`, `gate`, `velocity` and `key` follow the played note, `shape` and `shiftshape` the synthesizer's knobs, `param1` to `param6` its oscillator parameters. It also writes the `manifest.json` for the chosen platform. The `examples` folder has about a dozen programs, among them FM, Karplus-Strong, djembe, harpsichord and piano.

### [FXBox](https://github.com/Sreekmans/fxbox)

<div><a href="https://github.com/Sreekmans/fxbox"><img width="60%" class="mx-auto d-block" src="img/fxbox.jpg" alt="The FXBox screen showing the tape echo settings"></a> </div>

[FXBox](https://github.com/Sreekmans/fxbox) by [Steven Reekmans](https://www.stevenreekmans.be) (GPL-3.0) turns a Zynthian Kit V4, built on a Raspberry Pi 4, into a standalone multi-effect unit for external instruments, which needs neither the [Zynthian](#zynthian-platform) software nor a computer while playing. A fixed chain of eight switchable effects (filter, saturation, distortion, chorus, phaser, tape echo, reverb and compressor) is controlled from the kit's four encoders, with VU meters, MIDI clock and presets. The effects are written in Faust with the Faust libraries and run in a C++ JACK engine.

### [Hothouse DSP Pedal Kit](https://clevelandmusicco.com/hothouse-diy-digital-signal-processing-platform-kit/)

<div><a href="https://clevelandmusicco.com/hothouse-diy-digital-signal-processing-platform-kit/"><img width="40%" class="mx-auto d-block" src="img/hothouse.png"></a> </div>

<span class="badge badge-success">Commercial</span> The Hothouse DSP Platform Kit by Cleveland Music Co. is a DIY kit designed for creating custom digital audio effects pedals. It embeds the Electrosmith [Daisy Seed](https://docs.daisy.audio/hardware/Seed/) processor and has stereo I/O, MIDI compatibility, and support for custom code development. This open-source platform is ideal for hobbyists and developers seeking to experiment with DSP algorithms. Thanks fo the [faust2hothouse](https://github.com/grame-cncm/faust/tree/master-dev/architecture/hothouse) script, the pedal can be programmed with Faust.

### labeth

<div><a href="https://labeth.github.io/open-helixlt/"><img width="60%" class="mx-auto d-block" src="img/labeth.jpg" alt="Sound Studio: the sound library sorted by kind on the left, a list of drives with their waveforms and DSP use in the middle, and the knobs of Dual Drive on the right"></a> </div>

Open-source tools and sounds by [labeth](https://github.com/labeth) for the Analog Devices SHARC DSPs found in effects processors, written from the public manuals: a compiler toolchain that takes Faust programs, a library of sounds written in Faust and a studio to make them, the last two for the unofficial [open-helixlt](https://labeth.github.io/open-helixlt/) firmware of the Line 6 Helix LT and for the HX Stomp. The sounds and the studio have run in a simulator only, never on a real unit.

#### [open-sharc-sounds](https://github.com/labeth/open-sharc-sounds)

[open-sharc-sounds](https://github.com/labeth/open-sharc-sounds) (GPL-3.0-or-later) is the sound layer of this firmware: a library of amplifiers, cabinets, drives, delays, modulations, reverbs, synthesizers, keyboards and drum kits as modules, the compiler `soundc` that makes a module (`.ohx`) from a Faust or C program, measures its cycles and memory on the simulated DSP and refuses it over its limits, and a converter for the player's own amplifier models (NAM) and impulse responses. The library is 216 Faust programs in `library/`, with shared libraries of its own (`fx_reverb.lib`, `guitar.lib`...); `soundc` has Faust write C (`-lang c -single`) with standard libraries patched for the DSP, the sample rate fixed at 48 kHz and sines computed instead of read from a table.

#### [open-sharc-toolchain](https://github.com/labeth/open-sharc-toolchain)

[open-sharc-toolchain](https://github.com/labeth/open-sharc-toolchain) (GPL-3.0 for the tools, MIT for the code they put in a program) is an open-source compiler toolchain for the SHARC DSPs found in effects processors, mixers and synthesizers (ADSP-2146x and SHARC+ ADSP-2156x), written in Rust: C compiler, assembler, linker, boot-stream builder, simulator and verification tools. A Faust program is one more input to `sharc-build`: a new Faust backend, `faust -lang sir`, writes the toolchain's intermediate representation instead of C and passes on what Faust knows (non-overlapping buffers, ring-buffer delay lines, values that change only on events) so the SHARC backend can make faster code. It also checks the licenses of the Faust library functions a program uses.

#### [open-sound-studio](https://github.com/labeth/open-sound-studio)

[open-sound-studio](https://github.com/labeth/open-sound-studio) (GPL-3.0-or-later) is Sound Studio, a web page that is also a native app (Tauri), to make, collect, audition and export the modules of [open-sharc-sounds](#open-sharc-sounds), with a one-click trial on an HX Stomp by a RAM run over WebUSB that writes nothing to the unit's memory. A new sound starts from a Faust template (amp, cab, delay, drive, drums, keys...); the Faust compiler, built to WebAssembly, runs in a worker of the page with the library's files, so that the sound is compiled and heard in the browser before it is exported.

### [M0SS-101 virtual analog monosynth](https://www.kickstarter.com/projects/andrewjohnmarch/m0ss-101-a-virtual-analog-monosynth)

<div><a href="https://www.kickstarter.com/projects/andrewjohnmarch/m0ss-101-a-virtual-analog-monosynth"><img width="40%" class="mx-auto d-block" src="img/moss101.png"></a> </div>

<span class="badge badge-success">Commercial</span> The M0SS-101 is a compact virtual analog monosynth in a rugged guitar pedal enclosure, designed for hands-on subtractive synthesis. It features 26 buttons and one encoder for intuitive control of 42 parameters, with RGB LEDs providing visual feedback. Parameter selection and editing are simple: press a button, turn the encoder, and monitor signal flow through LEDs. It supports MIDI learn for easy integration and stores up to 17 presets for quick recall. Built to be affordable and fun, the M0SS-101 balances depth, usability, and playability in a small form factor. The DSP engine is designed in Faust. Its firmware, by [Andrew March](https://github.com/marchingband), is [open source](https://github.com/marchingband/M0SS-101) (GPL-3.0), with the Faust program `m0ss.dsp` and the C++ it generates. His [M0SS-309](https://github.com/marchingband/M0SS-309) is a bare-metal firmware built with the Circle library for the Raspberry Pi, whose three-voice synthesizer and chorus, delay and reverb master effects are also Faust programs.

### [Making Sound Machines](https://makingsoundmachines.com)

<a href="https://makingsoundmachines.com"><img width="60%" class="mx-auto d-block" src="img/makingsoundmachines.png"></a>

<span class="badge badge-success">Commercial</span> Making Sound Machines are a duo of makers from Düsseldorf, Germany. We build kits, modules and DIY projects, and use the projects we’ve built to make music. Faust is used in several projects.

### [MC-420](https://anentrypoint.github.io/mc-420/)

<div><a href="https://anentrypoint.github.io/mc-420/"><img width="50%" class="mx-auto d-block" src="img/mc-420.jpg" alt="MC-420 performance screen with a grid of 20 loop slots (one recording), effect and engine buttons, input and output meters, tempo and CPU status"></a> </div>

[MC-420](https://github.com/AnEntrypoint/mc-420) (MIT) is a right-to-repair live workstation for punch-in musicians, on a Raspberry Pi 4 running Alpine Linux and played from an APC Key 25 class grid controller: 20 loopers quantized with Ableton Link, a six-voice polyphonic pitch-lock, a modal-resonator synth, a granulator and swappable effects. Its DSP is Faust source rather than a firmware blob: the loop engine, the effects chain, the pitch-lock and the Resonode synth are `.dsp` files that a repair technician or a musician can open, change and recompile; only the granulator is C++. The user's own effect is an LV2 bundle dropped on the flash storage, which can be written in Faust too.

### metaSurface64 and metaFx

Control surfaces for continuous sound transformation from [blanchemain.info](http://blanchemain.info), with the libfaust compiler embedded.

#### [metaFx](https://github.com/dblanchemain/metaFx)

<div><a href="https://github.com/dblanchemain/metaFx"><img width="35%" class="mx-auto d-block" src="img/metaFx.png"></a>  </div>

The [metaFx](http://blanchemain.info/Documents/Programmation/index.php?page=metaFx) is a control surface for continuous sound transformations in real time, just like the metaSurface64.

Like [metaSurface64](#metasurface64), it has both its own loop generator and a multi-effects FX engine, but its operation is different, especially for the management of plugin chains and pads.

Each mixer on this surface can directly control the gain and the attached plug-ins. It is also possible to control the tracks of an external sequencer (Ardour or Reaper). To do this, the application uses OSC controllable modules that come from the Faust language library that is embedded in the application. Its interest lies in the construction of a parallel sound processing chain in the form of a graph.

#### [metaSurface64](http://blanchemain.info/Documents/Programmation/index.php?page=metaSurface)

<a href="http://blanchemain.info/Documents/Programmation/index.php?page=metaSurface"><img width="60%" class="mx-auto d-block" src="img/metaSurface.png"></a>

metaSurface64 is a real-time continuous sound transformation control surface that features both its own loop generator for up to 64 voices and a multi-effects FX engine. The application embeds the libfaust dynamic version of the Faust compiler.

### [mightymic](https://github.com/twonoise/mightymic)

<div><a href="https://github.com/twonoise/mightymic"><img width="90%" class="mx-auto d-block" src="img/mightymic.jpg" alt="The MightyMic LV2 plugin in Carla, with its ratio, notch, mains frequency and filter controls"></a> </div>

[mightymic](https://github.com/twonoise/mightymic) by twonoise (MIT), the author of [lcrmeter.dsp](#lcrmeterdsp), is a high dynamic range passive microphone: a dynamic microphone with two 600 Ω transformers fitted in its body, wired to the stereo line input of a PC sound card under Linux. The two channels are subtracted to make a differential input, and a second output taken at a lower level, read by a second stereo ADC, takes over on the peaks that overload the first. The plugin that does it is a Faust program compiled with `faust2lv2` and run with JACK: a per-sample comparator switches between the main and the peak inputs, followed by filters, among them a mains hum remover. A second Faust program is the test signal source used for the measurements.

### [MOD Audio](https://mod.audio/)

<div><a href="https://mod.audio/"><img width="60%" class="mx-auto d-block" src="img/mod-audio.jpg"></a> </div>

<span class="badge badge-success">Commercial</span> The compact and powerful standalone guitar effects ecosystem to express your creativity at home, in the studio and on stage, which can be programmed [with Faust](http://builder.mod.audio).

### M-VAVE FM-1

Projects around the M-VAVE FM-1 pocket FM synthesizer, whose community firmwares and tools use Faust.

#### [FM1 Mix](https://github.com/RichAldana/FM1-Studio)

<div><a href="https://github.com/RichAldana/FM1-Studio"><img width="45%" class="mx-auto d-block" src="img/fm1-mix.jpg" alt="FM1 Mix mixer page for the synthesizers, with channel strips for the emulated FM-1, the connected FM-1 and the master, each with three EQ knobs and a fader"></a> </div>

[FM1 Mix](https://github.com/RichAldana/FM1-Studio) by [RichAldana](https://github.com/RichAldana) (GPL-3.0-only) is an Android app built around the M-VAVE FM-1 pocket FM synthesizer. It runs the FM-1 and its community firmwares in an emulator (the [fm1-emu](https://github.com/joakimeriksson/fm1-emu) core), mixes that emulated FM-1 with the USB audio of a real one plugged into the phone, and follows the real FM-1's MIDI clock. Around them it adds a mixer with EQ, a recorder and slicer, motion recording, and an XY performance pad with 26 effects. Nine of these effects (Moog filter, echo, two reverbs, phaser, flanger, overdrive, pitch shifter and a pumping compressor) are written in Faust in `native/fx/faust/` and compiled to C++, which the app's Rust audio engine calls through a small C interface.

#### [KRUPP-NEURAL](https://github.com/CaptainChronosis/KRUPP-NEURAL)

<div><a href="https://github.com/CaptainChronosis/KRUPP-NEURAL"><img width="45%" class="mx-auto d-block" src="img/krupp-neural.jpg" alt="KRUPP-NEURAL acoustic instrument atlas showing the positions of its reference timbres"></a> </div>

[KRUPP-NEURAL](https://github.com/CaptainChronosis/KRUPP-NEURAL) by [CaptainChronosis](https://github.com/CaptainChronosis) is a neural synthesizer for the FM-1 that moves between struck, plucked and bowed timbres. Its Faust models in `lab/teacher/` generated reference sounds for training the neural engine that runs on the hardware.

#### [Ripple](https://charlesvestal.github.io/fm1-ripple)

<div><a href="https://charlesvestal.github.io/fm1-ripple"><img width="25%" class="mx-auto d-block" src="img/ripple.jpg" alt="Ripple euclid droplet on the FM-1 screen: three rings of dots with the hits larger, 4 in 16 kick pattern at 108 bpm"></a> </div>

[Ripple](https://github.com/charlesvestal/fm1-ripple) by [Charles Vestal](https://charles.pizza) (MPL-2.0) is a firmware for the M-VAVE FM-1 synthesizer, inspired by monome's [norns](#norns). It runs droplets, instruments written in Lua, over currents, the sounds they play, written in Faust, Pure Data or C. In disk mode the FM-1 shows up as a USB drive: copying a droplet or a current onto it installs it, with nothing to reflash. The built-in currents written in Faust are a two-operator FM voice, a small feedback-delay reverb, a Karplus-Strong plucked string and a two-saw synth voice, and an emulator on the project's site runs a Faust current in the browser as it is written.

### Neal Stewart

[Neal Stewart](https://github.com/nealstewart)'s tools and effects for the Zoom MS-70CDR+ and compatible MultiStomp Plus pedals: effects written in Faust are compiled to the pedals' `.ZD2` modules, tried in the browser in WebAssembly, and built as a desktop VST3 plugin from the same `.dsp` files.

#### [faust2zd2](https://nealstewart.github.io/faust2zd2/)

<div><a href="https://nealstewart.github.io/faust2zd2/"><img width="55%" class="mx-auto d-block" src="img/faust2zd2.jpg" alt="FAUST FX pedalboard auditioner in the browser: a test synth with a TB-303 loop and a keyboard, the list of ZD2 effects, and the XA RVB reverb pedal in the signal chain"></a> </div>

[faust2zd2](https://nealstewart.github.io/faust2zd2/) (formerly zoom-faust-fx, MIT, [source](https://github.com/nealstewart/faust2zd2)) is a toolchain for writing custom effects for the pedals, built on [stomphacks](https://github.com/thammer/stomphacks). It compiles Faust `.dsp` effects into `.ZD2` modules, maps their controls to pedal knobs from slider metadata, checks audio, aliasing and DSP load, and installs the effects over USB-MIDI. Its `pedal.lib` gives the effects their pedal helpers, covered by 4 reference examples, and a browser auditioner runs the effects in WebAssembly, compiled from their Faust-generated C. Its online Studio compiles the `.dsp` being written in the page with [faustwasm](https://github.com/grame-cncm/faustwasm), plays it in an AudioWorklet and runs automated checks before the effect is built and transferred to the pedal.

#### [faust2zd22vst](https://github.com/nealstewart/faust2zd22vst)

[faust2zd22vst](https://github.com/nealstewart/faust2zd22vst) is a command-line tool that compiles a folder of [faust2zd2](#faust2zd2) effects into one native VST3 plugin with JUCE. It reads each `<name>/<name>.dsp`, its `zd2_*` and `declare` metadata and its slider tags, and builds a pedal-like editor with an effect browser, input and output gain with headroom meters, 1x, 2x or 4x oversampling reported to the host as latency, and a footswitch bar. A shadowing `pedal_config.lib` gives the desktop builds eight times the delay buffers of the pedal, without touching the hardware builds.

#### [hverv_effects](https://github.com/nealstewart/hverv_effects)

[hverv_effects](https://github.com/nealstewart/hverv_effects) (HvervEffects) is a collection of 60 effects written in Faust in 6 categories (dynamics, filter, modulation, SFX, delay and reverb), many of them emulating vintage digital hardware: the PS1, SNES, Sega CD and Mega Drive sound chips, 90s samplers, failing codecs and scratched CDs. Each effect is one `.dsp` built on [faust2zd2](#faust2zd2)'s `pedal.lib` and its own `hverv.lib`, compiled to `.ZD2` modules tested on the MS-70CDR+, to a [browser auditioner](https://nealstewart.github.io/hverv_effects/), and with [faust2zd22vst](#faust2zd22vst) to a single VST3 plugin for macOS and Windows, published in its releases.

### [Nemesis](https://github.com/modularev/Nemesis)

<div><a href="https://github.com/modularev/Nemesis"><img width="50%" class="mx-auto d-block" src="img/nemesis.jpg"></a>  </div>

Nemesis by [Arev Imer](https://arevemreimer.com) is a multichannel DSP platform for Eurorack, with open hardware (CC BY-NC-SA 4.0) and software (GPL-3.0). It is built around a Teensy 4.1 and a Cirrus CS42448 codec, with eight audio inputs and eight outputs, CV inputs and, on its second revision, an OLED display. Its audio programs are [written in Faust](https://github.com/modularev/Nemesis/tree/main/software) and compiled during the PlatformIO build by `faust_build.py`, with architecture files derived from Faust's Teensy architecture; label metadata binds each control to a knob or CV jack. The 16 programs include a Juno-106-style polysynth, reverbs, a granular sampler, modal percussion, and emulations of the Lexicon Prime Time II and the Eventide H949.

### [norns](https://monome.org/docs/norns/)

<div><a href="https://monome.org/docs/norns/"><img width="50%" class="mx-auto d-block" src="img/norns.jpg" alt="The grey norns sound computer seen from the front: its screen, three keys and three encoders"></a> </div>

<span class="badge badge-success">Commercial</span> [norns](https://github.com/monome/norns) by [monome](https://monome.org) (GPL-3.0) is a sound computer, built around a Raspberry Pi, that is "many sound instruments": scripts in Lua and DSP engines define its behavior, and it connects to grids, MIDI and other controllers. In its audio system, crone, the system mixer's Zita-Rev1 reverb and stereo compressor are Faust programs (`crone/dsp/ZitaReverb.dsp`, `StereoCompressor.dsp`), compiled to C++ with the Faust compiler and built into the mixer.

### [PUCA DSP](https://www.crowdsupply.com/ohmic/puca-dsp)

<a href="https://www.crowdsupply.com/ohmic/puca-dsp"><img width="60%" class="mx-auto d-block" src="img/pico-dsp.png"></a>

<span class="badge badge-success">Commercial</span> PUCA DSP is an open-source, Arduino-compatible ESP32 development board for audio and digital signal processing (DSP) applications. It offers an expansive audio-processing feature set on a small-format, breadboard-friendly device that provides audio inputs, audio outputs, a low-noise microphone array, an integrated test-speaker option, additional memory, battery-charge management, and ESD protection all on one tiny PCB. The board can be programmed [using Faust](https://github.com/ohmic-net/puca_dsp).

### Rebel Technology OWL

The OWL platform of [Rebel Technology](https://www.rebeltech.org) runs patches written in Faust, Pure Data, Max gen~ or C++, on its own pedals and modules and on partner hardware.

#### [BioSignals](https://github.com/RebelTechnology/BioSignals)

<div><a href="https://github.com/RebelTechnology/BioSignals"><img width="50%" class="mx-auto d-block" src="img/BioSignalsTop.png"></a>  </div>

BioSignals is a data aquisition and processing device for EMG, ECG and EEG signals. Since it is using the [OpenWare](https://github.com/RebelTechnology/OpenWare) firmware, it can be programmed with Faust.

#### [Genius Eurorack Module](https://www.rebeltech.org/product/genius/)

<div><a href="https://www.rebeltech.org/product/genius/"><img width="20%" class="mx-auto d-block" src="img/genius.jpg"></a>  </div>

<span class="badge badge-success">Commercial</span> The Genius is the next evolutionary step for the OWL platform, and the first product released based on a Cortex M7 microcontroller. It runs the OWL firmware and so can be programmed with Faust. A demo running bells from thee [physical library](https://faustlibraries.grame.fr/libs/physmodels/) can be [listened to here](https://www.youtube.com/watch?v=AnytPyN9mLE&feature=emb_imp_woyt).

#### [LICH](https://www.befaco.org/lich/)

<div><a href="https://www.befaco.org/lich/"><img width="25%" class="mx-auto d-block" src="img/lich.png"></a> </div>

<span class="badge badge-success">Commercial</span> Technology OWL platform that allows you to use Pure Data, Max Gen or Faust code into your module!. Lich is a Befaco Rebel collaboration that brings back Owl’s platform with this new hardware iteration. It has stereo in and out, four pot controls summed to cv inputs (like the classic Owl module) And as addition, CV and Gate outputs, patch selection with display and USB MIDI host and device connections.

#### [Patches for the OWL Pedal/Eurorack Module](https://github.com/olilarkin/OL-OWLPatches)

This is a collection of patches written or ported specifically for the OWL. Most of them were written using Faust and if you want to modify them you'll need to have a working FAUST installation. C++ source code (the .hpp files) for the OWL can be generated by running the "updateFaustPatches.py" python script. Then you will need to rebuild the OWL firmware and upload it to the device.

#### [Rebel Technology](https://www.rebeltech.org/)

<a href="https://www.rebeltech.org/"><img class="mx-auto d-block" src="img/owl.jpg"></a>

<span class="badge badge-success">Commercial</span> The OWL Pedal is an open source, programmable stage effects pedal, made for guitarists, musicians, hackers and programmers. Users can program their own effects, or download ready-made patches from our growing online patch library.

### Romain Michon instruments

Instruments built by Romain Michon at CCRMA, Stanford, with Faust synthesis and physical models.

#### [Nuance](https://ccrma.stanford.edu/~rmichon/nuance/)

<a href="https://ccrma.stanford.edu/~rmichon/nuance/"><img class="mx-auto d-block" src="img/nuance.jpg"></a>

Nuance, by Romain Michon, Julius O. Smith III, Chris Chafe, Matthew Wright and Ge Wang, adds multi-touch force detection to the iPad. A force-sensitive resistor under each corner of the tablet modulates the amplitude of its own sine oscillator (2, 6, 10 and 14 kHz), and the mixed signal enters the iPad through the audio jack. The DSP of its iPad apps is written in Faust and wrapped with MobileFaust: one Faust function band-pass filters the four carriers and extracts their amplitudes, the forces, in the same audio callback as the synthesizer it controls. The apps are percussion instruments whose drums are modal physical models built with the Faust-STK. It is described in a [2016 paper](https://ccrma.stanford.edu/~rmichon/publications/doc/SMC16-nuance.pdf).

#### [The BladeAxe](https://ccrma.stanford.edu/~rmichon/bladeaxe/)

<a href="https://ccrma.stanford.edu/~rmichon/bladeaxe/"><img class="mx-auto d-block" src="img/ba.jpg"></a>

The BladeAxe, by Romain Michon, Julius O. Smith III, Matthew Wright and Chris Chafe, is a guitar-like instrument built around an iPad Air 2. Plucking its polycarbonate blades fitted with piezoelectric sensors, or tapping its laser-engraved textured plate, produces sounds that drive the virtual strings; the touch screen sets pitches and parameters. The electric guitar model, a modified extended Karplus-Strong algorithm with ten virtual strings, is written entirely in Faust and followed by effects from the Faust libraries (amp simulator, flanger, phaser, chorus, echo, reverb, distortion, wah); it is compiled to vectorized C++ for the iOS app. It is described in a [NIME 2016 paper](https://ccrma.stanford.edu/~rmichon/publications/doc/NIME16-bladeaxe.pdf); a first version, running on a laptop, was presented at [ICMC 2014](https://ccrma.stanford.edu/~rmichon/publications/doc/ICMC14-BladeAxe.pdf).

#### [The PlateAxe](https://ccrma.stanford.edu/~rmichon/bladeaxe/)

<a href="https://ccrma.stanford.edu/~rmichon/bladeaxe/"><img class="mx-auto d-block" src="img/plateaxe.jpg"></a>

The PlateAxe, by the same authors, is a percussion instrument made to play the BladeAxe's iPad app in another form factor. It has laser-engraved tapping surfaces like the BladeAxe, and a small plucking interface where a polycarbonate disc of varying diameter gives excitations whose spectrum depends on where it is plucked; switches and knobs route these signals to the input channels of the app. Its sound is computed by the same Faust program as the BladeAxe's, a physical model driven by these real-world signals and followed by effects from the Faust libraries, compiled to vectorized C++ and running on the iPad. It is presented in the same [NIME 2016 paper](https://ccrma.stanford.edu/~rmichon/publications/doc/NIME16-bladeaxe.pdf).

### [SHARC DSP Board](https://wiki.analog.com/resources/tools-software/sharc-audio-module/faust)

<a href="https://wiki.analog.com/resources/tools-software/sharc-audio-module/faust"><img class="mx-auto d-block" src="img/sam.jpg"></a>

<span class="badge badge-success">Commercial</span> The SHARC Audio Module is an audio development board from Analog Devices built around the ADSP-SC589 processor, whose two SHARC cores can each run a different Faust program. Programs are prototyped in the [Faust online editor](https://faust.grame.fr/editor), which exports them for the board through [`faust2sam`](https://github.com/grame-cncm/faust/blob/master-dev/tools/faust2appls/faust2sam), a Faust script with an architecture specific to the module. The three generated C++ files go into the `faust` folder of a core in the board's bare-metal framework for CrossCore Embedded Studio. The wiki's examples include a MIDI-controlled reverb, a sawtooth synth, and a virtual analog synthesizer with an effects chain on the second core.

### [sk-engines](https://github.com/shakfu/sk-engines)

[sk-engines](https://github.com/shakfu/sk-engines) by Shakeeb Alireza, author of [ssp](#ssp) and cyfaust, is an alternative firmware for the [Spotykach](https://synthux.academy/store/spotykach), a Daisy-based instrument by Synthux Academy (MIT). The panel, pads, clock, CV and SD card stay the same, and the DSP engine underneath is swapped by flashing another build, among some twenty engines. Four of them are Faust: a reverb with three algorithms generated from Faust sources (Dattorro plate, Zita-Rev1 hall and Greyhole), and a chorus, a filter and a synthesizer voice generated from a Faust program and a small JSON manifest, with no hand-written C++. Other engines host Csound and ChucK. The same author's [daisy-apps](https://github.com/shakfu/daisy-apps) (MIT) runs these engines on bare Daisy hardware, the Pod, the Patch and the patch.init() module, with an OLED parameter interface generated from the parameters each engine declares. Its Faust kernels, the chorus, the filter, the three reverbs, the voice and a tape effect with wow, flutter and Jiles-Atherton saturation from `hysteresis.lib`, are generated with cyfaust and a small architecture file of the project.

### [squares-and-circles](https://github.com/eh2k/squares-and-circles)

<div><a href="https://github.com/eh2k/squares-and-circles"><img width="25%" class="mx-auto d-block" src="img/squares-and-circles.jpg" alt="The front panel of an Ornament &amp; Crime module running squares-and-circles: a small display, two buttons, two encoders, and the trigger, CV and output jacks"></a> </div>

[squares-and-circles](https://github.com/eh2k/squares-and-circles) by [eh2k](https://github.com/eh2k) is an alternate firmware for the Ornament & Crime (O_C) Eurorack module on the Teensy 4.0. In the manner of the Monomachine and Machinedrum, it has four engine slots, each holding a synthesizer, drum, effect or sequencer engine controlled by the trigger inputs, the CV inputs or a clock, and the signal of one engine can be routed into the next. Many engines reuse open-source algorithms, notably those of Mutable Instruments, and two come from the Faust libraries: the Djembe drum is `pm.djembe` and the Rev-Dattorro plate reverb is `re.dattorro_rev`, each compiled to C with `faust -lang c` and included as a header, the six sliders of the reverb becoming its knobs. The firmware also carries a C++ port of `aanl.lib`, the antialiased nonlinearities of the Faust libraries.

### [ssp](https://github.com/shakfu/ssp)

<div><a href="https://www.percussa.com"><img width="65%" class="mx-auto d-block" src="img/ssp.jpg" alt="The Percussa SSP Eurorack module, with its screen, four encoders and buttons"></a> </div>

[ssp](https://github.com/shakfu/ssp) is a collection of 20 open-source modules for the [Percussa SSP](https://www.percussa.com/), a Eurorack module whose host software, Synthor, loads plugins: loopers, synths, drum machines, sequencers and live-coding environments. Faust reaches the SSP in two ways. The `fstr` module loads Faust programs (`.dsp`) from the SD card and compiles them on the SSP itself with the LLVM backend of libfaust, so a program can be edited, including from a USB keyboard, and reloaded with no rebuild.

Its first 16 controls become the SSP's encoders, `[cv:N]` metadata attaches a CV input to a control, the program's inputs and outputs map to the module's eight audio/CV jacks, and `declare options "[nvoices:N]"` makes a program polyphonic, played over MIDI. A Faust program can also be compiled to C++ with [cyfaust](https://github.com/shakfu/cyfaust) and built into a module of its own, like the `chrs` stereo chorus; a [guide](https://github.com/shakfu/ssp/blob/master/docs/FAUST_PLUGINS.md) walks through both routes.

### [Stave Synth](https://github.com/codyvanscyoc/stave-synth)

<div><a href="https://github.com/codyvanscyoc/stave-synth"><img width="60%" class="mx-auto d-block" src="img/stave-synth.jpg" alt="The Sound page of the Stave Synth browser interface: two oscillators with their envelopes, the shared filter and the stereo settings"></a> </div>

[Stave Synth](https://github.com/codyvanscyoc/stave-synth) by [Cody Van Scyoc](https://github.com/codyvanscyoc) (MIT) is a keyboard instrument for worship music that runs on a Raspberry Pi: a USB MIDI keyboard plays an ambient pad of two oscillators layered with a SoundFont piano or a tonewheel organ, and a phone, tablet or laptop on the same network controls it from a touch interface in the browser. It has seven reverb types, an octave-up shimmer, freeze, a chord drone, tempo-synced LFOs and delay, a bus compressor and presets that crossfade. The DSP that runs on the Pi is mostly Faust: ten `.dsp` files, for the oscillator bank, the reverbs (a feedback delay network, a plate on `re.dattorro_rev` and tuned resonators), the ping-pong delay, the sympathetic resonance, the organ and its Leslie, the piano room, the compressor and the master effects, compiled with `faust -lang c` into shared libraries called by the Python engine. A version for the Pi 4, in beta, moves the engine to C++ around the same Faust modules.

### [stm32-faust-synth](https://github.com/Jacajack/stm32-faust-synth)

<a href="https://github.com/Jacajack/stm32-faust-synth"><img width="70%" class="mx-auto d-block" src="img/stm32synth.png"></a>

[STM32 synthesizer video](https://www.youtube.com/watch?v=7w-DwwoFKhU) is a short presentation of a polyphonic synthesizer based on STM32F405 µC. Faust is used for signal processing and a TLV320AIC23B stereo codec serves as DAC. Another more recent video is [here](https://www.youtube.com/watch?v=sdmgSUM9pkg).

### [Stratus](https://chaosaudio.com/products/stratus)

<div><a href="https://chaosaudio.com/products/stratus"><img width="55%" class="mx-auto d-block" src="img/Stratus.png"></a> </div>

<span class="badge badge-success">Commercial</span> The compact, all-in-one pedal by [Chaos Audio](https://chaosaudio.com/). Run multiple effects at once, swap between presets, and loop for up to 5 minutes.
Stratus® features a 5-minute looper, hands-free preset switching, and a wide range of effects options. You can save and load presets, chain up to seven effects, and access new effects through Tone Shop™. Beginners can experiment and learn without breaking the bank. Seasoned performers save space, time, and benefit from advanced options like MIDI control. The pedal can be [programmed with Faust](https://chaosaudio.com/pages/developer-portal), see also the [faust-stratus](https://github.com/bassmanitram/faust-stratus/tree/main) project. Here are some examples:

<div><img width="25%" class="mx-auto d-block" src="img/the_leveler.jpg" alt="The Leveler effect"> </div>

- **The Leveler** is a compressor, using a custom algorithm that evens out dynamics and lifts the overall level, while leaving the character of the sound, written by [magnetophon](https://github.com/magnetophon).

<div><a href="https://chaosaudio.com/collections/reverb/products/spring-reverb-60s-surf-tank"><img width="25%" class="mx-auto d-block" src="img/spring_reverb.jpg"></a> </div>

- **Spring Reverb** delivers the iconic sound of classic spring tanks, a staple in countless recordings. Infuse your tone with instant retro character, from subtle ambience to bold and over-the-top, written by [Daniel Leonov](https://github.com/daleonov).

Starting march 2026, the [AI FX Builder](https://chaosaudio.com/blogs/whats-new/introducing-ai-fx-builder-create-any-effect-you-can-imagine) directly allows to prompt effects, possibly combining it with a [NAM model](https://www.neuralampmodeler.com) automatically translated to Faust code.

### [Syfala project](https://github.com/inria-emeraude/syfala)

<div><a href="http://lyva.me/interactive-synth/"><img width="50%" class="mx-auto d-block" src="img/zybo-z20.jpg"></a> </div>

Automatic compilation of Faust audio DSP programs for AMD-Xilinx FPGAs, developed by the [Emeraude team](https://team.inria.fr/emeraude/), and funded by the [FAST](https://fast.grame.fr) ANR project. Supported board models are:

- Digilent **Zybo Z7-10** - Zynq-7000 ARM/FPGA SoC Development Board
- Digilent **Zybo Z7-20** - Zynq-7000 ARM/FPGA SoC Development Board
- Digilent **Genesys ZU-3EG** - Zynq UltraScale+ MPSoC Development Board

### [TangNano Faust](https://github.com/pschatzmann/TangNanoFaust)

[TangNano Faust](https://github.com/pschatzmann/TangNanoFaust) by [Phil Schatzmann](https://www.pschatzmann.ch) (Apache-2.0) runs Faust programs on the Sipeed Tang Nano 20K FPGA board. One generic bitstream implements a floating-point DSP core with all of Faust's math functions, and delay lines and tables in block RAM or SDRAM; `faust2tang` turns the bytecode produced by the Faust compiler into a program for this core, which is loaded at run time, without rebuilding the FPGA, and plays on the board's I2S amplifier. `faust2tang` is header-only C++ that also runs on a microcontroller (ESP32, RP2040) or as a compile server over WiFi, an Arduino library discovers the program's parameters and controls them over SPI or a UART, including from MIDI, and a computer can load and control programs over the board's USB port.

### [teensy-wfs](https://github.com/hatchjaw/teensy-wfs)

<div><a href="https://github.com/hatchjaw/teensy-wfs"><img width="45%" class="mx-auto d-block" src="img/wfs-controller.png"></a> </div>

Distributed Wave Field Synthesis (WFS) implementation for networked Teensies. There is a WFS Controller JUCE app in wfs-controller. This uses JACK's C API to set up ports and connect to any Teensy JackTrip clients. It notifies the clients of their positions in the WFS array, plus the positions of virtual sound sources, via OSC over UDP multicast. The WFS algorithm is [written in Faust](https://github.com/hatchjaw/teensy-wfs/tree/main/src).

### [The KeyWi](https://ccrma.stanford.edu/~mcaren/keyWI/)

<a href="https://ccrma.stanford.edu/~mcaren/keyWI/"><img width="60%" class="mx-auto d-block" src="img/keywi-image-transparent.jpg"></a>

An Expressive and Accessible Electronic Wind Instrument, where the sound is synthesized with Faust running on the Bela Mini processing board.

### [The Striso board](https://www.striso.org)

<a href="https://www.striso.org"><img width="50%" class="mx-auto d-block" src="img/striso.jpg"></a>

<span class="badge badge-success">Commercial</span> The Striso board is a very expressive music instrument which combines multidimensionally sensitive keys with an innovative note layout that helps understand the structures in music. The keys capture each subtle finger movement, which allows for levels of musical expression previously only known to acoustic instruments. Additionally, accents and sound effects can be added by shaking and moving the instrument as a whole.

The internal sound is written in Faust, and is controlled directly by the signals from the keys and motion sensor. External synthesizers can be controlled using MPE MIDI, or using OSC which is easier to set up for Faust synthesizers. The [firmware source code](https://github.com/striso/striso-control-firmware) is released as open source.

### [VADD: Volcano Auditory Display Device](https://github.com/TedApel/VADD)

<div><a href="https://github.com/TedApel/VADD"><img width="45%" class="mx-auto d-block" src="img/vadd.jpg" alt="VADD infrasound sonification device: a clear weatherproof box with a loudspeaker and two control knobs over the Teensy electronics"></a> </div>

[VADD](https://github.com/TedApel/VADD) by [Ted Apel](https://vud.org) and Jeffrey Johnson is a portable device that makes the infrasound of volcanoes audible in the field, built on a Teensy 3.6 with its audio shield, an infrasonic microphone and a small amplifier. The sonification is a Faust program compiled with `faust2teensy` into an object of the Teensy Audio Library: the microphone signal, below 20 Hz, is low-pass filtered, scaled, and used to modulate the frequency of a sine oscillator, and three band-stop filters then remove the unmodulated carrier, so that only the movements of the infrasound are heard. Two potentiometers set the carrier frequency and the modulation depth, and a third the volume. The device is described in a paper of the International Conference on Auditory Display (ICAD 2021), with a video.

### [Valve Steam Deck](https://www.steamdeck.com)

<div><a href="https://www.steamdeck.com"><img width="60%" class="mx-auto d-block" src="img/steam-deck.jpg" alt="The Steam Deck seen from the front: the screen between the two thumbsticks, the D-pad, the trackpads and the face buttons"></a> </div>

<p class="text-center text-muted small">Photo: Liam Dawe / GamingOnLinux, <a href="https://commons.wikimedia.org/wiki/File:Steam_Deck_(front).jpg">CC BY-SA 4.0</a></p>

<span class="badge badge-success">Commercial</span> [Valve](https://www.valvesoftware.com)'s Steam Deck handheld gaming PC tunes its built-in speakers and microphone with Faust. The SteamOS package that holds the device's audio configuration ([public mirror of the repository](https://github.com/evlaV/valve-hardware-audio-processing)) contains Faust programs compiled to LV2 plugins with the faust-lv2 architecture and loaded in PipeWire filter chains: `valve_deck_speakers.dsp` for the speaker tuning, `valve_deck_microphone.dsp` for the microphone chain, and `valve_binaural.dsp`, a binaural hardware tuning meant for headphones or speakers close to the ears such as the Valve Index. They share a generic speaker-tuning library, written with the Faust standard libraries, with equalizers, band splitting and compression.

### Wingie2 and its firmwares

Wingie2, the handheld stereo resonator by [Mengqi Music](https://www.mengqimusic.com), can be programmed with Faust; alternative firmwares are written for it.

#### [Blippoo for Wingie](https://github.com/mengqimusic/bfw)

<div><a href="https://github.com/mengqimusic/bfw"><img width="50%" class="mx-auto d-block" src="img/Blippoo-for-wingie.jpeg"></a> </div>

Blippoo for Wingie is an alternative firmware for Wingie2. The new firmware is inspired by Blippoo Box, a genius instrument created by Rob Hordijk (1958-2022), who contributed a lot to synthesizer design. May his spirit lives on in his instrument designs, thoughts, and influences.

The new firmware could turn your Wingie2 into a self-contained instrument capable of producing a variety of sounds and patterns. As a great companion, it will help you in your music-making practice especially when you want to applicate controlled chaos in your music. The DSP is [written in Faust](https://github.com/mengqimusic/bfw/blob/main/Blippoo.dsp).

#### [Wingie2](https://www.mengqimusic.com/wingie2-introduction)

<div><a href="https://www.mengqimusic.com/wingie2-introduction"><img width="30%" class="mx-auto d-block" src="img/Wingie2.png"></a>  </div>

<span class="badge badge-success">Commercial</span> [Wingie2](https://www.mengqimusic.com/wingie2-introduction) is a handheld stereo resonator that you can use as a development platform, and can be [programmed with Faust](https://github.com/mengqimusic/Wingie2).

### [Zynthian platform](https://zynthian.org)

<div><a href="https://zynthian.org"><img width="50%" class="mx-auto d-block" src="img/Zynthian.png"></a>  </div>

<span class="badge badge-success">Commercial</span> Zynthian is a new class of musical device. A powerful multitimbral synthesizer and audio processor, capable of managing up to 16 audio chains simultaneously. Also, it's a MIDI processor and router, equipped with standard MIDI ports, USB, WIFI & wired networks. Zynthian is a community-driven project and it's 100% open source. The Zynthian platform can be [programmed with Faust](https://francescoganassin.files.wordpress.com/2021/03/the-tale-of-faust-and-zynthian.pdf) with some [DSP examples here](https://github.com/francescoganassin/FaustDSP-synths).

## Plugins and effects

Audio effects: VST, AU, CLAP, LV2 plugins and standalone effect applications.

### [23Tape - Analog Tape Emulation](https://23dsp.gumroad.com/l/23Tape)

<div><a href="https://23dsp.gumroad.com/l/23Tape"><img width="55%" class="mx-auto d-block" src="img/mediumtape.png"></a> </div>

<span class="badge badge-success">Commercial</span> Bring your mixes to life with 23Tape, a high-fidelity analog tape emulation designed for surgical control or wild, lo-fi destruction. Built in FAUST and powered by a deep DSP architecture, 23Tape goes beyond typical saturation plugins—offering a complete, dynamic simulation of magnetic tape behavior.

### [AFDN-reverb](https://github.com/nickgang/AFDN-reverb)

<div><a href="https://github.com/nickgang/AFDN-reverb"><img width="45%" class="mx-auto d-block" src="img/afdn-reverb.jpg" alt="Block diagram of the Ambisonic feedback delay network: direct signal, early reflections with positive and negative rotations, late field on channel W, and wet/dry mix"></a> </div>

AFDN-reverb by [Nick Gang](https://github.com/nickgang) and Wisam Reid at Stanford University (MIT) is a feedback delay network reverb for Higher Order Ambisonics, [written in Faust](https://github.com/nickgang/AFDN-reverb/tree/master/Source/Faust) and in Max. The library `AFDN.lib` adapts the FDN reverberator of Faust's `reverbs.lib`, and `afdnRev1st.dsp`, `afdnRev2nd.dsp` and `afdnRev3rd.dsp` apply it to first, second and third order input (4, 9 and 16 channels, ACN ordering, SN3D normalization). Every channel gets eight feedforward early reflections; these are rotated in the sound field by a "Reflection Width" angle, and the omnidirectional channel W then feeds a 16-line feedback delay network with a Hadamard matrix. The delay lengths are prime powers computed from the minimum and maximum room dimensions (`de.prime_power_delays`), and the decay time is set separately in five frequency bands (`fi.filterbank`). The programs run in Max through `faustgen~`; the repository also has a Max version built with gen~ and a C external, a patch for binaural rendering and a binaural demo recording.

### [Ambitools](http://www.sekisushai.net/ambitools/)

<a href="http://www.sekisushai.net/ambitools/"><img width="50%" class="mx-auto d-block" src="img/ambitools.jpg"></a>

Ambitools is a collection of plug-ins and tools for 3D sound field synthesis using Higher Order Ambisonics (HOA). The plugins are [written in the Faust language](https://github.com/sekisushai/ambitools/tree/master/Faust), which allows them to be compiled for a multitude of architectures and platforms (Windows, Mac, Linux, WebAudio, embedded systems, etc.)

Moreover, the code is written in a scalable way: there is no limit to the maximum Ambisonic order! Other tools are also available, such as a 3D Visualizer written in the Processing language.

### [AskompX](https://github.com/xUnD3athx/AskompX)

[AskompX](https://github.com/xUnD3athx/AskompX) by [UnD3ath](https://github.com/xUnD3athx) (GPL-3.0) is an asymmetrical compressor, in VST3 and CLAP for Windows, Linux and macOS: the positive and negative halves of the signal are compressed separately, which keeps the audio centred and, with the two thresholds unlinked, adds even harmonics with a tube-like tone. It is a Rust rewrite with nih-plug of [Askomp](https://github.com/AquaSounds/Askomp) by AquaSounds (GPL-2.0), a VST3 plugin in C#. Both are built on the same Faust program, `askomp_dsp.dsp`, compiled by the C# backend for Askomp and by the Rust backend (`faust -lang rust -double`) for AskompX, and wrapped with a waveform display, draggable threshold lines and meters.

### [Bass Preamp Drive](https://github.com/jujudusud/BPD)

<div><a href="https://github.com/jujudusud/BPD"><img width="40%" class="mx-auto d-block" src="img/ampeg.jpeg"></a>  </div>

The goal of this project is to digitally reproduce the behavior of a well-known electric bass preamp: Ampeg SVT3 Pro. This preamp has been copied by several manufacturers. So we have an almost perfect copy with the Bugera BVP5500 which has four preamplifier tubes. An analog copy is also available as a pedal, the Tech 21 BDDI. The project is based on advances in the simulation of analog circuits made available by the Guitarix project and the excellent Faust from Grame cncm.

### brummer10 LV2 plugins

Hermann Meyer ([brummer10](https://github.com/brummer10)), the author of [Guitarix](#guitarix), publishes LV2 plugins for Linux whose DSP is written in Faust, with interfaces drawn with his libxputty toolkit and his XUiDesigner tool.

#### [CollisionDrive.lv2](https://github.com/brummer10/CollisionDrive)

<div><a href="https://github.com/brummer10/CollisionDrive"><img width="30%" class="mx-auto d-block" src="img/CollisionDrive.png"></a>  </div>

CollisionDrive is modeled after the Horizon Devices Precision Drive, a modern overdrive pedal with a built-in noise gate, with DSP [written in Faust](https://github.com/brummer10/CollisionDrive/tree/main/CollisionDrive/dsp).

#### [GxPlugins.lv2](https://github.com/brummer10/GxPlugins.lv2)

<div><a href="https://github.com/brummer10/GxPlugins.lv2"><img width="35%" class="mx-auto d-block" src="img/GxSuppaToneBender.png"></a>  </div>

GxPlugins.lv2 is a set of more than 40 extra standalone lv2 plugins designed to compliment the Guitarix project. Each plugin exists as its own submodule under this repository. The DSP code has been written with Faust.

#### [MetalTone.lv2](https://github.com/brummer10/MetalTone)

<div><a href="https://github.com/brummer10/MetalTone"><img width="30%" class="mx-auto d-block" src="img/MetalTone.png"></a>  </div>

Distortion Pedal simulation. MetalTone is modeled after the renowned BOSS MT-2 Metal Zone, a high gain distortion pedal with an advanced EQ section, with DSP [written in Faust](https://github.com/brummer10/MetalTone/tree/main/MetalTone).

#### [Slowmo.lv2](https://github.com/brummer10/slowmo.lv2)

<div><a href="https://github.com/brummer10/slowmo.lv2"><img width="60%" class="mx-auto d-block" src="img/slowmo.png"></a>  </div>

A multiband slow gate with delay/echo. The C++ files for the effect are generated from Faust DSP files: [Bandsplit.cc](https://github.com/brummer10/slowmo.lv2/blob/main/slowmo/Bandsplit.cc), [Delay.cc](https://github.com/brummer10/slowmo.lv2/blob/main/slowmo/Delay.cc) and [Volume.cc](https://github.com/brummer10/slowmo.lv2/blob/main/slowmo/Volume.cc).

#### [Xmonk.lv2](https://github.com/brummer10/Xmonk.lv2)

<div><a href="https://github.com/brummer10/Xmonk.lv2"><img width="30%" class="mx-auto d-block" src="img/xmonk.jpg" alt="The Xmonk window: a meditating figure on a mandala background, between the Gain and Sustain sliders"></a> </div>

[Xmonk.lv2](https://github.com/brummer10/Xmonk.lv2) (0BSD) is a small LV2 formant synthesizer for Linux and Windows, "an LV2 toy" with a mandala-like control surface drawn with libxputty. Its whole DSP comes from Faust: the voice is `pm.SFFormantModelBP` of `physmodels.lib`, a sawtooth through resonant bandpass formant filters with vowel interpolation, followed by a stereo reverb and a stereo delay, all converted to C++ by the dsp2cc script of Guitarix.

#### [XPlugs.lv2](https://github.com/brummer10/XPlugs.lv2)

<div><a href="https://github.com/brummer10/XPlugs.lv2"><img width="45%" class="mx-auto d-block" src="img/HarmonicExciter.png"></a>  </div>

This repository contain the LV2 plugins developed using libxputty/XUidesigner. The included makfile allows the build of all plugins against a single checkout of libxputty. Each plugin exists as its own submodule under this repository. Some of the DSP code has been written with Faust.

#### [XUiDesigner](https://github.com/brummer10/XUiDesigner)

<div><a href="https://github.com/brummer10/XUiDesigner"><img width="50%" class="mx-auto d-block" src="img/XUiDesigner.png"></a>  </div>

A WYSIWYG LV2 X11UI GUI creator tool. Provide a easy to use GUI generator tool to create X11 UI's for LV2 plugins. Currently only libxputty is supported, but the generated GUI C file could be used probably with other widget tool-kits as well, just a wrapper file is needed to translate the generated file to the needs of a toolkit.

XUiDesigner could now parse faust (.dsp) files and generate a full LV2 Bundle for them. A faust (.dsp) file could be given by the command-line parameter -f or simply by drag it on the Designer window. It will create all control widgets which you could then rework to your needs before you save your Bundle.

### Dataforte pedal emulations

[Tristan Tarrant](https://github.com/tristantarrant) ([Dataforte](https://github.com/dataforte-audio)) models classic guitar pedals component by component in Faust. Each pedal is released under GPL-2.0-or-later as LV2, VST3 and CLAP plugins and a standalone JACK app, several of them with a MOD Devices modgui, and its signal path is written in Faust.

#### [BluesFuse Preamp](https://github.com/dataforte-audio/bluesfuse-preamp)

<div><a href="https://github.com/dataforte-audio/bluesfuse-preamp"><img width="25%" class="mx-auto d-block" src="img/bluesfuse-preamp.jpg" alt="BluesFuse Preamp plugin with gain, tone, model and compression controls"></a> </div>

[BluesFuse Preamp](https://github.com/dataforte-audio/bluesfuse-preamp) emulates five variants of the Xotic BB Preamp overdrive. The Faust program `bluesfuse.dsp` implements the overdrive and tone shaping for the guitar and bass variants.

#### [Caterwaul](https://github.com/dataforte-audio/caterwaul)

<div><a href="https://github.com/dataforte-audio/caterwaul"><img width="25%" class="mx-auto d-block" src="img/caterwaul.jpg" alt="Caterwaul pedal face with a screen-print of Munch's The Scream at sunset, a MODEL dial from 1977 to 2002, DRIVE, TONE and LEVEL knobs and a footswitch"></a> </div>

[Caterwaul](https://github.com/dataforte-audio/caterwaul) is nine overdrives of the Tube Screamer family in one plugin, with a modgui: the BOSS OD-1 of 1977, the Ibanez and Maxon TS-808, TS-9, Metal Screamer and TS-10, the Exar OD-1, the Turbo and Hot modes of the TS9DX and TS-7, and the 2002 Keeley mod. A MODEL dial switches the component set of the same diode-feedback clipper and active tone stack (gain leg, feedback network, diodes, tone capacitors and pot tapers), and the OD-1 has its own topology. The Faust program `src/caterwaul.dsp` solves the diode clipper per sample with Newton steps, and its linear stages are generated symbolically with sympy into `src/caterwaul_tf.lib`.

#### [Cheeky Ape](https://github.com/dataforte-audio/cheeky-ape)

<div><a href="https://github.com/dataforte-audio/cheeky-ape"><img width="30%" class="mx-auto d-block" src="img/cheeky-ape.jpg" alt="Cheeky Ape green pedal face with a monkey badge, LEVEL, LOW, HIGH and GAIN knobs, an AMP/MIXER output switch and a footswitch"></a> </div>

[Cheeky Ape](https://github.com/dataforte-audio/cheeky-ape) is a component-level emulation of the DigiTech Bad Monkey tube overdrive, with a modgui, also built as an AU plugin with DPF. It models the J201 input follower, the Tube Screamer-derived diode-feedback clipper, the active treble cut/boost, the 107 Hz gyrator bass cut/boost, the audio-taper LEVEL pot and both of the pedal's outputs, the full-range AMP OUT and the cab-simulated MIXER OUT. The Faust program `src/cheekyape.dsp` holds the whole signal path, with a closed-form solution for the 1N4148 diode clipper, and its linear stages are generated with bilinear-transform coefficients into `cheekyape_tf.lib`.

#### [Coral Ensemble](https://github.com/dataforte-audio/coral-ensemble)

<div><a href="https://github.com/dataforte-audio/coral-ensemble"><img width="30%" class="mx-auto d-block" src="img/coral-ensemble.jpg" alt="Coral Ensemble pedal face drawn as a dawn coral reef with fish and shells, RATE and DEPTH knobs, MIX, MODE and STEREO knobs, a guitar/bass MODEL switch and a footswitch"></a> </div>

[Coral Ensemble](https://github.com/dataforte-audio/coral-ensemble) emulates the BOSS CE-2 chorus, with the component set of the CE-2B bass version as a model, the Standard, CE-1 Chorus and CE-1 Vibrato modes of the CE-2W, and a stereo output with the output schemes of the CE-2W, CE-1, CE-3 and DC-2. Its Faust program `src/coralensemble.dsp` models the bucket-brigade delay swept by a triangle LFO, the pre- and de-emphasis shelving and the Sallen-Key anti-aliasing filters around it, and the dry/wet mix.

#### [Eclectic Mistress](https://github.com/dataforte-audio/eclectic-mistress)

<div><a href="https://github.com/dataforte-audio/eclectic-mistress"><img width="35%" class="mx-auto d-block" src="img/eclectic-mistress.jpg" alt="Eclectic Mistress pedal face with RATE, RANGE, COLOR and VOLUME knobs, a MONO/SPLIT/WIDE switch, a FLANGE/FILTER MATRIX switch, a MODEL selector, a MIX knob and a footswitch"></a> </div>

[Eclectic Mistress](https://github.com/dataforte-audio/eclectic-mistress) emulates the Electro-Harmonix Electric Mistress flanger family, mono in and stereo out: four analog versions (the 1976 18 V pedal, the 1979 mains-powered Deluxe, the 1981 9 V V6 and the 1999 reissue) and a modern mode that adds a chorus tap. Its Faust program `src/eclecticmistress.dsp` implements the bucket-brigade delay swept by the LFO, the feedback through the COLOR pot that gives the resonant flanging, and the filter matrix mode, with the delay ranges, LFO rates and feedback of each version.

#### [Ferric](https://github.com/dataforte-audio/ferric)

<div><a href="https://github.com/dataforte-audio/ferric"><img width="30%" class="mx-auto d-block" src="img/ferric.jpg" alt="Ferric pedal face with TAPE HEAD and MODE switches, TIME, WOW &amp; FLUTTER, TAPE AGE, MIX, REPEATS and SPRING knobs, four small trim knobs and a footswitch"></a> </div>

[Ferric](https://github.com/dataforte-audio/ferric) is a tape echo with three virtual tape machines (a fixed playback head, a multi-head pair and a sliding single head), each with three modes, and a modgui. It follows the controls and delay ranges of the Strymon El Capistan v2, with its own physical model of the tape channel. The Faust program `src/ferric.dsp` implements a variable-speed tape transport with fractional-delay playback heads, so that turning TIME glides in pitch like a tape machine, record and playback equalization, tape saturation and bias, a bandwidth loss that accumulates on every repeat, wow and flutter, crinkle, hiss, and a dispersive spring reverb.

#### [Fullbore](https://github.com/dataforte-audio/fullbore)

<div><a href="https://github.com/dataforte-audio/fullbore"><img width="30%" class="mx-auto d-block" src="img/fullbore.jpg" alt="Fullbore blue pedal face with BOOST, DRIVE, TONE and VOLUME knobs, CLIP, MODE and ERA switches and two footswitches"></a> </div>

[Fullbore](https://github.com/dataforte-audio/fullbore) emulates the Fulltone Full-Drive 2 MOSFET overdrive (the 2009 revision, with a switch for the 2007 one). It models the circuit traced from a real unit: the Tube Screamer-style clipping stage, the standard and MOSFET clippers solved as a circuit, the Comp Cut / Vintage / Flat Mids switch, the boost channel and the tone stack. The DSP is the Faust program `src/fullbore.dsp`, with transfer functions derived symbolically with sympy and generated into `src/fullbore_tf.lib`.

#### [Highness](https://github.com/dataforte-audio/highness)

<div><a href="https://github.com/dataforte-audio/highness"><img width="30%" class="mx-auto d-block" src="img/highness.jpg" alt="Highness pedal face with a crowned snowy peak under the northern lights, LEVEL and GUITAR knobs and a bypass switch"></a> </div>

[Highness](https://github.com/dataforte-audio/highness) emulates the KAT TB Plush, a recreation of the 1980s Brian May treble booster, with a modgui. Its single BC239 transistor stage is solved per sample as a nonlinear circuit in the Faust program `src/highness.dsp`, with a fixed 20-iteration Newton loop on the transistor's node voltages, so that it compresses and clips asymmetrically when the guitar pushes it. A GUITAR control models the low input impedance that the booster presents to the pickups.

#### [Iron Lung](https://github.com/dataforte-audio/iron-lung)

<div><a href="https://github.com/dataforte-audio/iron-lung"><img width="30%" class="mx-auto d-block" src="img/iron-lung.png" alt="Iron Lung pedal interface with LEVEL, TONE, ATTACK and SUSTAIN knobs and a 1986/later VCA switch"></a> </div>

[Iron Lung](https://github.com/dataforte-audio/iron-lung) emulates the 1986 BOSS CS-3 Compression Sustainer, the first version with the NEC uPC1252H2 (dbx 1252) VCA. It models the circuit stage by stage from the service schematic: the input buffer, the current-mode VCA and its 8.8 kHz I/V pole, the active tone stage, the class-A output buffer, and the full-wave transistor rectifier of the feedback sidechain, whose 339 Hz highpass makes bass compress less than treble. A switch selects the original VCA or the later production part. The DSP is written in Faust in `src/ironlung.dsp` and built with [DPF](https://github.com/DISTRHO/DPF), with a scalable GUI and a MOD Devices modgui drawn from the same artwork.

#### [Lip Service](https://github.com/dataforte-audio/lip-service)

<div><a href="https://github.com/dataforte-audio/lip-service"><img width="25%" class="mx-auto d-block" src="img/lip-service.jpg" alt="Lip Service talkbox pedal face with red lips around a VOWEL knob marked A, E, I, O, U, a talkbox tube, a VOC/REV/VOW mode switch, SPEED, SHIFT, SIBILANCE, MIX and LEVEL knobs and a footswitch"></a> </div>

[Lip Service](https://github.com/dataforte-audio/lip-service) is a talkbox from two inputs, with a modgui: the guitar is the carrier and a microphone on the voice supplies the mouth. Instead of a formant filter swept by an LFO, it estimates the mouth's transfer function from the microphone, normalized so that its shape does not depend on loudness, and applies it to a 16-band filter bank on the guitar, with a sibilance path that adds high-passed noise for consonants and a closed-mouth low-pass when the microphone is silent. A REVERSE mode gives the classic robot voice, and a VOWEL mode morphs a cascade of four formant resonators through A, E, I, O, U from a knob or MIDI. The whole signal path is the Faust program `src/lipservice.dsp`.

#### [PaulsShoe](https://github.com/dataforte-audio/paulsshoe)

<div><a href="https://github.com/dataforte-audio/paulsshoe"><img width="30%" class="mx-auto d-block" src="img/paulsshoe.jpg" alt="PaulsShoe plugin drawn as a wine tolex amp head with a cream sneaker on top, VOLUME, MID, DRIVE, TONE, SWEEP and PUSH knobs on a cream faceplate, and a footswitch on a wooden floor"></a> </div>

[PaulsShoe](https://github.com/dataforte-audio/paulsshoe) emulates the JHS PG-14, the Paul Gilbert signature distortion, with a modgui. It models the two circuits the pedal combines: a ±15 dB parametric mid band sweepable from 400 Hz to 7.5 kHz (a Wien-bridge bandpass that the MID pot pans against the dry signal), into a three-stage J201 amp simulator on an 18 V rail with no clipping diodes. In the Faust program `src/paulsshoe.dsp`, the JFET stages are solved per sample from the square law, in closed form or with two Newton steps, and the linear stages are generated symbolically with sympy into `src/paulsshoe_tf.lib`.

#### [Rodentia](https://github.com/dataforte-audio/rodentia)

<div><a href="https://github.com/dataforte-audio/rodentia"><img width="30%" class="mx-auto d-block" src="img/rodentia.jpg" alt="Rodentia pedal face drawn as a brick sewer arch with a rat at the bottom, a six-position MODEL dial set to LM308 SILICON, DIST, FILTER and VOLUME knobs on a pipe and a footswitch"></a> </div>

[Rodentia](https://github.com/dataforte-audio/rodentia) emulates six circuits of the Pro Co RAT op-amp distortion family, with a modgui, built with DPF: the original LM308 circuit, the OP07 RAT 2, the LED-clipping Turbo RAT, the germanium You Dirty RAT, and the silicon and MOSFET positions of the Fat RAT. It models the gain stage with its two-shelf gain leg, the AC-coupled diode clipper, the sweepable filter and the JFET output follower. In the Faust program `src/rodentia.dsp`, the clipper and the tone capacitor are solved together per sample with Newton steps and the follower in closed form, and the op-amp stage, with its finite bandwidth, is solved symbolically by nodal analysis into `src/rodentia_tf.lib`.

#### [Tinderbox](https://github.com/dataforte-audio/tinderbox)

<div><a href="https://github.com/dataforte-audio/tinderbox"><img width="30%" class="mx-auto d-block" src="img/tinderbox.jpg" alt="Tinderbox pedal face with a Live Edit panel (TREM BOOST, PRE-DELAY, REV BOOST, ORDER), INTENSITY, MIX, DECAY, SPEED and COLOR knobs, TREMOLO and REVERB type switches, a TAP button and TREMOLO ON, BYPASS and REVERB ON footswitches"></a> </div>

[Tinderbox](https://github.com/dataforte-audio/tinderbox) is a tremolo and reverb pedal with three tremolo circuits and three reverbs, switchable independently, with a modgui, built with DPF. It follows the controls and ranges of the Strymon Flint v2, with its own models of the circuits, and adds tap tempo, MIDI clock sync, true stereo and a reverb/tremolo order switch. The Faust program `src/tinderbox.dsp` implements a '61 harmonic tremolo (two bands modulated in antiphase), a '63 tube bias tremolo and a '65 neon-bulb photocell tremolo, and a '60s spring (dispersive allpass chain into damped combs), a '70s plate and a modulated '80s hall reverb.

#### [Understudy](https://github.com/dataforte-audio/understudy)

<div><a href="https://github.com/dataforte-audio/understudy"><img width="30%" class="mx-auto d-block" src="img/understudy.jpg" alt="Understudy brown pedal face with OCT 2, DIRECT and OCT 1 knobs, a CHECK LED and a footswitch"></a> </div>

[Understudy](https://github.com/dataforte-audio/understudy) emulates the 1982 BOSS OC-2 Octave, with a modgui, mixing the direct signal with one and two octaves down. The Faust program `src/understudy.dsp` follows the service notes of the pedal: the octaves are not synthesized from a divided square wave, but come from a flip-flop that switches a JFET every second input cycle and flips the gain of a differential amplifier, so that the guitar signal itself is inverted every other cycle and keeps its harmonic shape, along with the monophonic tracking and its glitches on chords and on the lowest notes.

#### [Unfazed](https://github.com/dataforte-audio/unfazed)

<div><a href="https://github.com/dataforte-audio/unfazed"><img width="30%" class="mx-auto d-block" src="img/unfazed.jpg" alt="Unfazed pedal face with SPEED and DEPTH knobs and a three-position REGEN switch"></a> </div>

[Unfazed](https://github.com/dataforte-audio/unfazed) emulates the MXR Phase 90 in its EVH90 form, a four-stage JFET phaser, with depth and regen controls added to the single knob of the original. Written in Faust and built with [DPF](https://github.com/DISTRHO/DPF), it models the traced circuit rather than a generic phaser: the four all-pass stages with their JFETs as voltage-controlled resistors, the bias point, the exponential ramp and asymmetric duty cycle of the LFO, and the dry/wet mixer.

#### [Why Cry?](https://github.com/dataforte-audio/why-cry)

<div><a href="https://github.com/dataforte-audio/why-cry"><img width="25%" class="mx-auto d-block" src="img/why-cry.jpg" alt="Why Cry? pedal face with its black treadle and the MODEL, RANGE, Q, LEVEL and MIX knobs"></a> </div>

[Why Cry?](https://github.com/dataforte-audio/why-cry) is a switchless inductor wah, with a modgui, played from a MIDI expression pedal: it engages when the treadle moves and returns to bypass when it is parked at the heel. It carries six traced circuits, among them the Vox V847, the Clyde McCoy, the Dunlop GCB-95 and the Colorsound wah. A Python script solves each circuit symbolically into a fifth-order transfer function of the treadle position; the wrapper evaluates it once per block and hands the coefficients of one biquad and three first-order sections to the Faust DSP, `src/whycry.dsp`.

### [DPF-Fadeli](https://github.com/DISTRHO/Fadeli)

An experiment with Faust Demo Library content as DPF plugins. Basically glueing a few different projects together, to compile Faust DSP programs in several plugins format: LADSPA, LV2, VST2, VST3, [CLAP](https://www.bitwig.com/stories/clap-the-new-audio-plug-in-standard-201/):

1. [DPF](https://github.com/DISTRHO/DPF)
2. [faust](https://faust.grame.fr/)
3. [faustpp](https://github.com/jpcima/faustpp)
4. [faust examples](https://faustdoc.grame.fr/examples/reverb/)

### [DuckingSpace](https://www.sonicskunk.com/)

<div><a href="https://www.sonicskunk.com/"><img width="60%" class="mx-auto d-block" src="img/duckingspace.jpg" alt="The DuckingSpace window: the ducking amount, speed and sensitivity on the left, the decay, size, modulation, damping, diffusion and color knobs of the HALL reverb on the right"></a> </div>

[DuckingSpace](https://www.sonicskunk.com/) by [Sonic Skunk](https://github.com/SonicSkunk) (GPL-3.0, [source](https://github.com/SonicSkunk/DuckingSpace)) is a free reverb plugin, VST3 on Windows and VST3 or AU on macOS, with ducking built in: the reverb drops while the input plays and fills the gaps when it stops, with no sidechain to set up. It adds a stereo chorus modulation, thirteen presets and a zoomable interface. It is built with [HISE](#hise), and both of its reverb engines are Faust programs compiled into HISE's scriptnode network: HALL (`VerbHall.dsp`) is an eight-line feedback delay network with allpass diffusers and a Hadamard matrix, adapted from `re.zita_rev_fdn` and `re.dattorro_rev`, and CLASSIC (`VerbScript.dsp`) is built on `re.jpverb` with a `de.fdelay` chorus.

### [EchoMatrix](https://improvoid.github.io)

<a href="https://improvoid.github.io"><img width="40%" class="mx-auto d-block" src="img/echomatrix.png"></a>

The EchoMatrix was designed to provide some of the functionality of the Yamaha UD Stomp pedal as used be Alan Holdsworth. This project will be submitted to the KVR Developer Challenge 2021 contest to highlight the power of the Faust DSP development environment and the JUCE framework to create a non-trivial effect VST3 using a managable amount of [Faust DSP code](https://github.com/improvoid/EchoMatrix).

### [Echoplex Ep-3 Simulator](https://github.com/Rickr922/echoplex-sim)

<div><a href="https://github.com/Rickr922/echoplex-sim"><img width="40%" class="mx-auto d-block" src="img/echoplex.png"></a>  </div>

This archive contains a virtual model of the Echoplex Ep-3 tape delay. The effect has been developed using Faust in the context of a project for the Sound Processing exam (Sound and Music Computing MSc, Aalborg University, Copenhagen, 2019).

The paper Faust Model of the Echoplex Tape Delay, included in the repo, provides more information on the algorithm.

### [EchoPlex EP4](https://michaelzajner.com/ep4/)

<div><a href="https://michaelzajner.com/ep4/"><img width="45%" class="mx-auto d-block" src="img/echoplex-ep4.jpg" alt="The EchoPlex EP4 plugin: the tape echo cabinet seen from above, with its front panel of knobs, recording level lights and jacks"></a> </div>

[EchoPlex](https://michaelzajner.com/ep4/) by [Michael Zajner](https://michaelzajner.com) (GPL-3.0, [source](https://github.com/mzajner/EchoPlex)) is a delay plugin built with [HISE](#hise) that models the Echoplex EP-4 tape echo, with a hardware-style interface whose time knob moves a needle display and whose LED meters follow the output. The tape model is a Faust program, a Faust node of the HISE DSP network: a delay line whose time is smoothed and then modulated by several slow drift terms of the capstan and pinch wheel, filtered noise and a faster flutter, a comb stage, and a feedback loop with soft saturation, the response of the playback head and bass and treble shelving filters. Two further effect slots also run Faust code: the Vital reverb of the Faust libraries, the Greyhole reverb and a reverse delay. The repository includes the research paper, the slides, MATLAB notes and audio examples of the model, and VST3 and AU builds are offered on the project's page. It is unrelated to the [Echoplex Ep-3 Simulator](#echoplex-ep-3-simulator).

### [elysiera](https://github.com/azur1s/elysiera?tab=readme-ov-file)

<div><a href="https://github.com/azur1s/elysiera?tab=readme-ov-file"><img width="60%" class="mx-auto d-block" src="img/elysiera.png"></a> </div>

elysiera by [azur1s](https://github.com/azur1s) (GPL-3.0) is a shimmer reverb plugin in VST3 and CLAP formats, written in Rust with nih-plug and an egui interface after ValhallaDSP's description of the Eno/Lanois shimmer sound. The whole signal path is the Faust program `faust/dsp.dsp`: low-pass and high-pass state-variable filters (`fi.svf`), an echo (`ef.echo`), two pitch shifters (`ef.transpose`, +12 and +5 semitones by default) whose levels are modulated by sine and cosine oscillators swapped between the channels, a volume modulation, and the `re.zita_rev1_stereo` reverb, joined by constant-power dry/wet mixers. The script `faust2params.py` compiles it to Rust (`faust -lang rust`) and generates the plugin's parameter list.

### [faust-sdn](https://sletz.github.io/faust-sdn/)

<div><a href="https://sletz.github.io/faust-sdn/"><img width="60%" class="mx-auto d-block" src="img/faust-sdn.jpg" alt="The plugin: the scattering delay network of a rotunda seen from above, its nodes and delay lines, the network controls and the mix knobs"></a> </div>

[faust-sdn](https://sletz.github.io/faust-sdn/) by [Stéphane Letz](https://github.com/sletz) (GPL-3.0, [source](https://github.com/sletz/faust-sdn)) ports [SDNReverb](https://github.com/pemaceelectro-cmd/SDNReverb) by Pemace Electro to Faust: the room reverb of [faust-vibereverb](#faust-vibereverb) with its late field computed by a scattering delay network that has the shape of the room. A node stands on each wall, on the ceiling and on the floor, and lossless junctions are joined by delay lines as long as the distances, filtered in twelve bands by the materials and the air: 6 nodes and 30 lines in a shoebox, up to 19 nodes and 342 lines in a rotunda. The library `sdnreverb.lib` designs and runs the network under `ondemand` with faust-rs, and its stereo, surround, binaural and Ambisonics programs run in an iPlug2 plugin (VST3, CLAP, AU, standalone) and a WebAssembly page. The method is patented in the United States.

### [faust-vibereverb](https://sletz.github.io/faust-vibereverb/)

<div><a href="https://sletz.github.io/faust-vibereverb/"><img width="60%" class="mx-auto d-block" src="img/faust-vibereverb.jpg" alt="The plugin: the plan of a basilica with its source and listener, the knobs of the room and the mix controls"></a> </div>

[faust-vibereverb](https://sletz.github.io/faust-vibereverb/) by [Stéphane Letz](https://github.com/sletz) (GPL-3.0, [source](https://github.com/sletz/faust-vibereverb)) ports [VibeReverb](https://github.com/pemaceelectro-cmd/VibeReverb) by Pemace Electro, who also made the organs of [faust-vibeorgan](#faust-vibeorgan), to Faust: a reverb computed from a room, with no recorded impulse response. The plan is drawn (a shoebox or up to 16 walls), the materials chosen among 22, the source and the microphones placed. All the signal processing is in the library `roomreverb.lib`, filter design included: early reflections from image sources up to the second order, filtered by the materials and the air, sparse echoes for what the walls scatter, and a feedback delay network of 4 to 32 lines whose filters set the decay in twelve bands; the designs run under `ondemand` with faust-rs, only while a control moves. `vibereverb.dsp` and its surround (5.1, 7.1) and binaural versions run in an iPlug2 plugin (VST3, CLAP, AU, standalone) and in a web page compiled to WebAssembly.

### [flatten](https://git.sr.ht/~kdsch/flatten/tree)

<div><a href="https://git.sr.ht/~kdsch/flatten/tree"><img width="30%" class="mx-auto d-block" src="img/flatten.png"></a> </div>

What is an [envelope flattener](https://git.sr.ht/~kdsch/flatten/tree/master/item/notes)? It's similar to an automatic gain control, compressor, or maximizer in that it acts by modifying the gain of the signal according to a control signal. Like these, the control signal is derived from the envelope of the input signal. The DSP is [written in Faust](https://git.sr.ht/~kdsch/flatten/tree/master/item/flatten.dsp).

### [Granola](https://github.com/jlp6k/faust-things)

<div><a href="https://github.com/jlp6k/faust-things"><img width="50%" class="mx-auto d-block" src="img/Granola.png"></a>  </div>

Granola is a monophonic granular live feed processor. The grain processor is inspired by the Mutable Instruments Beads. The grain window shape control is inspired by the GR-1 Granular synthesizer from Tasty Chips Electronics. The DSP code is written in Faust.

### [GuitarD](https://github.com/TobiasKozel/GuitarD)

<div><a href="https://github.com/TobiasKozel/GuitarD"><img width="55%" class="mx-auto d-block" src="img/guitarD.png"></a>  </div>

GuitarD by [TobiasKozel](https://github.com/TobiasKozel) (MIT) is a node-based multi-effects processor that started as its author's bachelor's thesis and is described by its README as experimental. Effects are nodes connected in a graph; it builds as a VST/AU plugin with a fork of iPlug2, and its DSP also compiles without the GUI as a header-only library. Twenty of its nodes are [developed with Faust](https://github.com/TobiasKozel/GuitarD/tree/master/src/nodes), among them wah (`ve.crybaby`, `ve.autowah`), reverb (`re.zita_rev1_stereo`), pitch shifter (`ef.transpose`), fuzz, overdrive, flanger, phaser, compressor, gate and parametric EQ. `scripts/compile_faust.py` compiles each `.dsp` to double-precision C++ with the custom architecture `FaustArchitecture.cpp`; the tuner and cabinet nodes are written in C++.

### [Guitarix](http://guitarix.org/)

<a href="http://guitarix.org/"><img class="mx-auto d-block" src="img/guitarix.jpg" alt="Card image cap"></a>

[Guitarix](http://guitarix.org/) by [Hermann Meyer](https://github.com/brummer10), Andreas Degert and other contributors (GPL-3.0-or-later, [source](https://github.com/brummer10/guitarix)) is a virtual guitar amplifier for Linux: a JACK application, which can also run headless, with amp and preamp models, tonestacks, cabinet emulations and a rack of effects, whose modules are also an LV2 plugin suite. Most of its DSP is written in Faust: about 170 programs in `trunk/src/faust` (the `gxamp*.dsp` amps, tonestacks, wahs, distortions, delays, reverbs) and over 200 in `trunk/src/LV2/faust` for the LV2 plugins. The script `tools/dsp2cc` post-processes the generated C++, which is kept in the repository so that Guitarix builds without Faust. Its neural amp modules (Neural Amp Modeler, RTNeural) are not Faust.

### [GULA Plugins](https://github.com/steveb/gula-plugins)

<div><a href="https://github.com/steveb/gula-plugins"><img width="25%" class="mx-auto d-block" src="img/gula-plugins.jpg" alt="MOD Devices pedal interface of the GULA Sweabed plugin with Freq A, Gain A, Freq B, Gain B and AB Sweep knobs and a footswitch"></a> </div>

A collection of guitar effect LV2 plugins ([The Vibey](https://github.com/steveb/gula-plugins#the-vibey), [The Splits](https://github.com/steveb/gula-plugins#the-splits), [The Fades](https://github.com/steveb/gula-plugins#the-fades), [SSaP Tone](https://github.com/steveb/gula-plugins#ssap-tone), [Sweabed](https://github.com/steveb/gula-plugins#sweabed), [Pequed](https://github.com/steveb/gula-plugins#pequed), [Peak audio to CV](https://github.com/steveb/gula-plugins#peak-audio-to-cv), [LFO CV](https://github.com/steveb/gula-plugins#lfo-cv)) with [MOD Devices](https://www.moddevices.com) user interfaces.

### jpcima plugins

Plugins by [jpcima](https://github.com/jpcima), written in Faust: reverb, string ensemble, phaser and bass preamp.

#### [Bass21](https://github.com/jpcima/Bass21)

<a href="https://github.com/jpcima/Bass21"><img width="70%" class="mx-auto d-block" src="img/bass21.png"></a>

This VST3 is a virtual-analog simulation of the famous Bass Driver DI Version 1 preamp pedal from Tech21. The discretization, while far from being exact, is moderately close to the original.
The potentiometers are identical to these physically present on the BDDI pedal, apart from the pregain which is specific to this digital version. The DSP code is written in Faust.

#### [fverb](https://github.com/jpcima/fverb)

<div><a href="https://github.com/jpcima/fverb"><img width="25%" class="mx-auto d-block" src="img/fverb.png"></a>  </div>

fverb (BSD-2-Clause) is a stereo version of the plate reverberator described by Jon Dattorro in 1997, with predelay, input low- and high-pass filters, input diffusion, tail density, decay, damping and a modulated tank. The whole reverb is `fverb.dsp`; `faustpp` turns it into C++ for a [DPF](https://github.com/DISTRHO/DPF) plugin built as LV2, VST2, LADSPA and JACK. The same program is the reverb effect of [sfizz](#sfizz), for which it was written.

#### [Stone phaser](https://github.com/jpcima/stone-phaser)

<div><a href="https://github.com/jpcima/stone-phaser"><img width="35%" class="mx-auto d-block" src="img/stone-phaser.png"></a>  </div>

A classic analog phaser effect. This is an analog phaser with similarity to the Small Stone. It has a color switch, which makes the phasing stronger when on, and adds some feedback controls. A stereo variant of the phaser is included. This effect is supported on MOD devices. The DSP code is [developed in Faust](https://github.com/jpcima/stone-phaser/tree/master/dsp).

#### [string-machine](https://github.com/jpcima/string-machine)

<div><a href="https://github.com/jpcima/string-machine"><img width="70%" class="mx-auto d-block" src="img/string-machine.png"></a>  </div>

This is a virtual-analog string ensemble synthesizer. The implementation is based on a digital model designed by Peter Whiting. The improvement of the model adds various abilities, in particular a virtual-analog emulation of the bucket brigade delay circuit. Most of the [DSP code](https://github.com/jpcima/string-machine/tree/master/sources/dsp) is developed using Faust. Three VST or LV2 are generated: **string-machine**, **string-machine-chorus** and **string-machine-chorus-stereo**.

### Kamil Lulko

Guitar plugins for Linux by [Kamil Lulko](https://github.com/Varcain) (GPL-3.0), each written entirely in Faust and built with `faust2lv2`: a double-tracking effect and two high-gain amp simulators, the amps also as VST3, with an interface built with DPF and a MODGUI.

#### [California Modern](https://github.com/Varcain/california-modern.lv2)

<div><a href="https://github.com/Varcain/california-modern.lv2"><img width="60%" class="mx-auto d-block" src="img/california-modern.jpg" alt="The California Modern front panel on diamond plate: Power switch with its red light, then Input, Gain, Bass, Mid, Treble, Presence, Master and Output knobs"></a> </div>

[California Modern](https://github.com/Varcain/california-modern.lv2) is a mono high-gain guitar amp for Linux x86-64, as an LV2 plugin with an X11 interface and a MODGUI, and as a VST3, with Input, Gain, Bass, Mid, Treble, Presence, Master and Output controls. The whole amp is written in Faust and compiled in double precision (`faust/california_modern.dsp` and fifteen libraries): triode stages oversampled through halfband filter pairs, the Gain pot with its bright capacitor, a cathode follower, tone stack, Master and phase inverter input solved together, a push-pull 6L6 stage with its screen resistors driving a reflected speaker load, and a diode-rectified supply whose reservoirs and choke sag with the current drawn. It reports its 36 frames of latency to the host and crossfades its bypass over 5 ms.

#### [DoubleTracker](https://github.com/Varcain/doubletracker.lv2)

[DoubleTracker](https://github.com/Varcain/doubletracker.lv2) is an LV2 plugin that simulates, from a single take, a guitar part played twice and panned hard left and right. The mono input goes dry to the left channel, and to the right goes a copy made to differ from it: a slowly wandering micro-delay of 5 to 60 ms for the timing, eight first-order all-pass filters with LFO-modulated coefficients for the phase, a noise-modulated delay line for a pitch drift that grows on sustained notes through onset detection, a wandering high shelf, asymmetric saturation and a transient softener. The plugin is a single Faust program compiled with `faust2lv2`, and its four controls are the timing, the push (depth and speed of the phase modulation), the onset sensitivity and the output gain.

#### [Racktifier](https://github.com/Varcain/Racktifier.lv2)

<div><a href="https://github.com/Varcain/Racktifier.lv2"><img width="60%" class="mx-auto d-block" src="img/racktifier.jpg" alt="The Racktifier front panel: Channel and Mode switches, then Input, Drive, Low, Mid, High, Presence, Master, Resonance and Output knobs"></a> </div>

[Racktifier](https://github.com/Varcain/Racktifier.lv2) is a high-gain guitar amp simulator for Linux, as an LV2 plugin with an X11 interface and a MODGUI, and as a VST3. It has two channels, Orange and Red, three modes, Vintage, Raw and Modern, and a front panel of Input, Drive, three-band tone stack, Presence, Master, Resonance and Output. The whole amp is written in Faust and oversampled four times (`faust/racktifier.dsp`): an input stage, 12AX7 triode stages on the Koren tube model with their Miller capacitance, a cathode follower, a tone stack whose capacitor states are solved together with the loaded Master, and a push-pull 6L6 power stage with its phase inverter, output transformer, negative feedback and a full-wave rectifier and choke supply, each in its own library. Its interface is built with DPF.

### [Kapitonov Plugins Pack](https://github.com/olegkapitonov/Kapitonov-Plugins-Pack)

<div><a href="https://github.com/olegkapitonov/Kapitonov-Plugins-Pack"><img width="45%" class="mx-auto d-block" src="img/Kapitonov.jpg"></a>  </div>

Set of 7 plugins for guitar sound processing, compiled in LADSPA and LV2 formats. Compatible with hosts such as Ardour, Qtractor, Carla, guitarix, jack-rack. The DSP of all of them is written in Faust.

### [KBVerb](https://github.com/sletz/KBVerb)

<div><a href="https://github.com/sletz/KBVerb"><img width="60%" class="mx-auto d-block" src="img/KBVerb.png"></a> </div>

KBVerb by [Corey Kereliuk](https://github.com/coreyker) (MIT, as declared in the code; [original repository](https://github.com/coreyker/KBVerb)) is a stereo reverb based on the [Midiverb architecture by Keith Barr](https://valhalladsp.com/2010/08/25/rip-keith-barr/): each channel is a loop of sections, each made of two all-pass filters and a delay, with the input added before every section, prime-number delay lengths and a single feedback control. It is written entirely in Faust in `KBVerb.dsp`, which its Makefile builds for Pure Data, SuperCollider, Max, VST and AU with the `faust2xxx` scripts. This fork by [Stéphane Letz](https://github.com/sletz) updates the code for the current Faust libraries and adds `bypass.lib` and variants with a click-free bypass, one of them loading everything by URL.

### [Leslie speaker simulator](https://github.com/miccio-dk/LeslieSim)

<div><a href="https://github.com/miccio-dk/LeslieSim"><img width="35%" class="mx-auto d-block" src="img/leslie.png"></a>  </div>

This archive presents a virtual simulation of the Leslie Speaker commonly found in Hammond electric organs. The digital effect has been developed using the FAUST programming language, and then ported into a VST-compatible format using the JUCE C++ framework.

### [Libre Audio Suite](https://libreaudio.org)

<div><a href="https://github.com/LibreAudio/Suite"><img width="90%" class="mx-auto d-block" src="img/libreaudio-suite.png" alt="Five Libre Audio Suite plugins side by side: limiter, equalizer, five-band mid/side compressor, delay and vocal processor"></a> </div>

[Libre Audio Suite](https://libreaudio.org) ([repository](https://github.com/LibreAudio/Suite)) is a collection of more than 20 free and open-source audio plugins (GPL-3.0) for content creators, musicians and sound engineers, in CLAP, VST3 and LV2 formats for Linux, macOS and Windows. It is made in Berlin by mastering engineer Klaus Scheuermann ([4ohm](https://4ohm.de)), author of [master_me](#master_me), and audio developer Filipe Coelho ([falkTX](https://falktx.berlin)), author of the [DISTRHO Plugin Framework](https://github.com/DISTRHO/DPF), with the support of the [Prototype Fund](https://www.prototypefund.de/).

Every processor is a Faust program: a loudness leveler following BS.1770, limiter, clipper, compressors (among them a five-band mid/side compressor and an upward compressor), gate, de-esser, transient shaper, equalizers, saturator, chorus, flanger, phaser, delay, reverbs including a spring reverb, vocal doublers and pseudo-stereo. At build time, each `.dsp` file is compiled by the Faust compiler, through the [faustdoctor](https://github.com/SpotlightKid/faustdoctor) post-processor, into a C++ class and a plugin description for DPF; input and output stages, also written in Faust, are shared by all the plugins. Each plugin has an Easy mode with a handful of controls and an Expert mode that exposes the whole engine, with one interface language across the suite. The first release is planned for November 27, 2026.

### [limiterStereo](https://github.com/dariosanfilippo/limiterStereo)

<div><a href="https://github.com/dariosanfilippo/limiterStereo"><img width="50%" class="mx-auto d-block" src="img/limiterStereo.png"></a>  </div>

Yet another look-ahead limiter code in Faust. The novel aspect of this limiter is that it uses N cascaded one-pole filters for amplitude profiling, which improves smoothness in the first to N-1 order derivatives and reduces total harmonic distortion. This design uses four cascaded one-pole lowpass filters, following the cut-off correction formula (8.9) found in [Zavalishin 2012].

### [LR_Delay](https://github.com/stoeckley/LR_Delay)

<div><a href="https://github.com/stoeckley/LR_Delay"><img width="20%" class="mx-auto d-block" src="img/LR_Delay.jpg" alt="The LR_Delay plugin window: volume, drive and width knobs, and pairs of left and right knobs for dry/wet, feedback, delay time and the low-pass and high-pass cutoffs"></a>  </div>

LR_Delay by [Butch Warns](https://butchwarns.de) (GPL-3.0) is a stereo delay plugin which emphasizes free (non beat-synced) controls for the individual channels, with a width control between dual mono and stereo and tone shaping in the feedback loop. The DSP is written almost entirely in Faust (`delay.dsp`, with internal oversampling) and compiled to C++ for a JUCE plugin (VST3, AU). The original repository was deleted in 2026: the link points to a [full copy](https://github.com/stoeckley/LR_Delay) of it, with its history, kept by another GitHub user ([archived copy](http://web.archive.org/web/20230128011652/https://github.com/butchwarns/LR_Delay) of the original).

### master_me and podcast tools

Tools for streaming, podcasting and video conferencing by Klaus Scheuermann ([trummerschlunk](https://github.com/trummerschlunk)) and contributors, built around the Faust mastering chain of master_me.

#### [BigBlueBetterAudio](https://github.com/trummerschlunk/BigBlueBetterAudio)

<div><a href="https://github.com/trummerschlunk/BigBlueBetterAudio/"><img width="90%" class="mx-auto d-block" src="img/BBBA.jpg"></a> </div>

BigBlueButton is one of the most popular free and open-source video conferencing systems. It is widely used in education settings, by NGOs, government and business units.

BigBlueBetterAudio enhances speech quality in BigBlueButton by making voices sound more natural and less fatiguing in real time. The DSP chain is written in Faust, compiled to WebAssembly, and runs in the browser as an AudioWorklet. It combines EQ, dynamics, and RNNoise-based voice enhancement—entirely client-side with no server load.

#### [master_me](https://github.com/trummerschlunk/master_me)

<a href="https://github.com/trummerschlunk/master_me"><img width="70%" class="mx-auto d-block" src="img/master_me_gui.png"></a>

Automatic audio mastering plugin for live-streaming, podcasting and internet radio stations.

With the first Covid-19 related lock-downs in 2020, many real-life concerts, conferences and festivals were forced into the digital domain - and sounded pretty crappy. Having worked for almost 20 years in audio mastering, Berlin based engineer Klaus Scheuermann started to develop master_me - a word fusion of automatic mastering and mini-me - in order to make open source streaming sound better. After a few weeks of learning and development, master_me was first used at the 'Quarantine Sessions' - a weekly distributed electro-acoustic improvised concert, hosted at Stanford's CCRMA Institute.

master_me was developed further to be an easy-to-use tool for all live streaming applications. In 2022 it was funded by the Prototype Fund, an open source software funding initiative by the german ministry of education and research. A stable release is available since September 2022. [ohos_master_me](https://github.com/xiaopeng-126/ohos_master_me) is a native port to HarmonyOS PC that keeps the Faust DSP of master_me and replaces its desktop interface with an ArkUI application.

#### [PodcastPlugins](https://github.com/trummerschlunk/PodcastPlugins)

<div><a href="https://github.com/trummerschlunk/PodcastPlugins"><img width="50%" class="mx-auto d-block" src="img/PodcastPluginTrack.png"></a> </div>

Podcast Plugins are easy-to-use plugins for speech enhancement, specifically designed for podcasters who can't or don't want to dig deeper into the craft of sound engineering. The bundle consists of two plugins: [PodcastPlugins TRACK](https://github.com/trummerschlunk/PodcastPlugins#podcastplugins-track) and [PodcastPlugins MASTER](https://github.com/trummerschlunk/PodcastPlugins#podcastplugins-master). The DSP is written in Faust by [Klaus Scheuermann](https://github.com/trummerschlunk).

### [MBStereophony](https://github.com/marcecj/faust_mbstereophony)

<div><a href="https://github.com/marcecj/faust_mbstereophony"><img width="40%" class="mx-auto d-block" src="img/mbstereophony.png"></a>  </div>

This is a simple implementation of a Regalia-Mitra filter bank using 3rd order Cauer low-pass filters as the base designs. There are four filter bank programs available which are described below. MBStereophony itself is a demo effect that down-mixes a stereo signal separately per frequency band.

### [Pulsar and Pulsar Dispersion](https://github.com/zzirblake/pulsar)

[Pulsar and Pulsar Dispersion](https://github.com/zzirblake/pulsar) by [Blake Corman](https://www.corman.io) (AGPL-3.0) are two audio plugins whose DSP is derived from the physics of pulsars, the rotating neutron stars whose beamed emission reaches us as a periodic pulse. Pulsar, the instrument, is a pulsar-synthesis engine in which a rotation clock sets the fundamental and a window clock shapes each emission, so that the duty cycle moves the sound from a click train to a sustained tone; it adds a drawable emission window, three detuned formant layers, random dropout, a 16-step gate and an orbital Doppler vibrato. Pulsar Dispersion smears transients into descending chirps with the 1/f² group delay that a radio pulse accrues crossing the interstellar plasma, with scatter, scintillation and a time-reversed pass that recompresses the chirps. Both are JUCE 8 plugins (VST3, AU and standalone) around a double-precision Faust core: Faust runs the audio-rate grain, source and scatter stages (`pulsar_06_15_a.dsp`, `pulsar_d2_source.dsp`, `pulsar_d2_scatter.dsp`), while the FFT dispersion and the Kepler solver of the vibrato run at block rate in C++.

### [Pult EQ](https://github.com/consint/Pult-EQ)

<div><a href="https://github.com/consint/Pult-EQ"><img width="60%" class="mx-auto d-block" src="img/pulteq.png"></a> </div>

Pult EQ is a free and open source Pultec style tube EQ VST3 plugin (64bit) for Linux and Windows. Pult EQ is not made for fine detailed work, but for adding mojo and sound coloration. Pult EQ is based on the Pultec EQ example of the [Wave Digital Filter](https://faustlibraries.grame.fr/libs/wdmodels/) model library in FAUST and on the airwindows Tube2 saturation.

### [RCVerb ("ReaClassical Verb")](https://github.com/chmaha/RCverb)

<div><a href="https://github.com/chmaha/RCverb"><img width="80%" class="mx-auto d-block" src="img/RCVerb.png"></a> </div>

A reverb suitable for classical music based on zita-rev1. Available as LV2 and CLAP by default (with optional VST3, VST2 and LADSPA). This plugin is part of the [ReaClassical](https://chmaha.github.io/ReaClassical/) project along with [RCComp ("ReaClassical Compressor")](https://github.com/chmaha/RCComp) and [Enover (RCVerb's big sister)](https://github.com/chmaha/Enover) additionals plugins, also written in Faust.

### [RDK](http://chiselapp.com/user/jcage/repository/rdk/doc/www/www/revdev.html)

<a href="http://chiselapp.com/user/jcage/repository/rdk/doc/www/www/revdev.html"><img width="40%" class="mx-auto d-block" src="img/reverb.jpg"></a>

Reverb Design is about creating a spacial impression aimed at sweetening the listening experience for a given context. The ambiguity of auditory and visual cues in reproduced sound makes it necessary to create an auditory illusion: To make this illusion work, I propose an aesthetic concept of simplicity and intelligibility based on psychoacoustic facts and recording practice as professional producer.

### [REACH](https://github.com/Sinuslabs/Reach)

<div><a href="https://github.com/Sinuslabs/Reach"><img width="50%" class="mx-auto d-block" src="img/reach-overview.jpg"></a>  </div>

Extraterrestrial Reverb for Electronic Music. REACH is modern creative Reverb that is made for synthetic sound sources. There are four effects included to transform the Signal. It features modular routing, pre and post filters and over 40 Presets. Part of the DSP code is [written in Faust](https://github.com/Sinuslabs/Reach/tree/main/DspNetworks/CodeLibrary/faust).

### [RenkySum](https://github.com/mark-renker/renky_denk_sum)

<div><a href="https://github.com/mark-renker/renky_denk_sum"><img width="60%" class="mx-auto d-block" src="img/renkysum.jpg" alt="The RenkySum editor, with its Console, Colour and Output sections"></a> </div>

[RenkySum](https://github.com/mark-renker/renky_denk_sum) by Mark Renker (MIT) is a vintage console summing plugin (AU, VST3 and standalone), with one instance on every track and one on the master. Its Channel number seeds a deterministic spread of component tolerances (gain trim, high-frequency pole, transformer asymmetry, crosstalk and noise), so that 32 instances are 32 slightly different strips, the same in every session. Channel instances encode their output with `sin()` and the mix bus instance decodes the DAW's sum with `asin()`, so that channels interact at the sum, and a 3D Depth knob scales phase rotation, programme-dependent harmonics, rail sag, crosstalk and the noise floor. It has three console models and 2x or 4x oversampling. The DSP is written in Faust and compiled into a JUCE 8 plugin with a custom editor. Mark Renker's other plugins also start in Faust: the five engines of [TOPOS](https://github.com/mark-renker/topos) (MIT), a modular filter matrix of six slots in three parallel lanes, each have a Faust prototype beside their C++ implementation; [Foresight TD-1](https://github.com/mark-renker/foresight-td1), an anticipatory transient designer, and [Resonant Matter Field](https://github.com/mark-renker/resonant-matter-field), a modal and microtonal synthesizer, keep Faust ports or companions of their DSP; and the first version of [Serge Animal TKB](https://github.com/mark-renker/serge-animal-tkb) (AGPL-3.0), a patchable Serge-style modular voice, was a Faust plugin.

### [ReverbZen](https://github.com/zeloe/ReverbZen)

<div><a href="https://github.com/zeloe/ReverbZen"><img width="40%" class="mx-auto d-block" src="img/ReverbZen.png"></a>  </div>

A Reverb written with Faust and JUCE, based on [SchroederReverberators](https://ccrma.stanford.edu/~jos/pasp/Schroeder_Reverberators.html). This reverb effect uses different stages. It splits input signal in parallel and uses different types of delaylines. Different filters are provided to get rid of unwanted resonances. Check out [reverb.dsp](https://github.com/zeloe/ReverbZen/blob/main/Source/reverb.dsp) file to get more detailed insight.

### [Screamer](https://github.com/mzuther/Screamer)

<div><a href="https://github.com/mzuther/Screamer"><img width="80%" class="mx-auto d-block" src="img/Screamer.png"></a>  </div>

Version 1.0 is the [accurate Faust reproduction](https://github.com/mzuther/Screamer/tree/master/modules) of a VST plug-in written in 2003. In later versions, the parameter ranges is modified and some new functionality are added.

This signal mangler features a weird kind of overdrive (see source code for exact formula), a hard-clip distortion, LFO-modulated bit reduction and the possibility of calculating the modulo of a signal.

### Slowbass plugins

[Slowbass](https://github.com/Slowbass) writes the sound of VST3 plugins for Cubase in Faust, compiled to C++ inside JUCE: simulations of studio hardware, circuit by circuit, and synthesizers and effects of its own.

#### [1176A](https://github.com/Slowbass/1176A)

<div><a href="https://github.com/Slowbass/1176A"><img width="80%" class="mx-auto d-block" src="img/1176a.jpg" alt="1176LN double interface with two channels of attack, release, input, output, ratio and meter controls, each with a VU meter"></a> </div>

[1176A](https://github.com/Slowbass/1176A) is a JUCE VST3 plugin and standalone application that simulates a specific two-channel UREI 1176LN FET limiter (REV-J front panel), so that a mix can be prepared in Cubase and the settings copied by hand to the hardware. Each channel models the electronic or transformer input, the BF245A FET used as a variable resistor, the push-pull line amplifier, the Lundahl output transformer and the feedback peak detector, with the front-panel ratios up to the all-buttons-in SPANK mode and a DUAL/LINK switch. The audio processing is written in Faust in `dsp/u1176ln.dsp`, with its own `dsp/c1176.lib`, and compiled to C++ for the plugin.

#### [CalrecEQ](https://github.com/Slowbass/CalrecEQ)

<div><a href="https://github.com/Slowbass/CalrecEQ"><img width="60%" class="mx-auto d-block" src="img/calreceq.jpg" alt="CalrecEQ interface with separate equalizer controls for the two channels"></a> </div>

[CalrecEQ](https://github.com/Slowbass/CalrecEQ) is a JUCE VST3 plugin that simulates the DIY version of the Calrec P1549 equalizer. Its Faust program `dsp/calrec_p1549.dsp` implements the four-band EQ independently for each channel.

#### [Fusee](https://github.com/Slowbass/Fusee)

<div><a href="https://github.com/Slowbass/Fusee"><img width="50%" class="mx-auto d-block" src="img/fusee.jpg" alt="The Fusée panel: oscillator, filter, envelope and LFO/arpeggiator sections with gold knobs and switches"></a> </div>

[Fusee](https://github.com/Slowbass/Fusee) (Fusée) is a monophonic synthesizer in the spirit of the small one-oscillator synths whose oscillator multiplies, such as the Waldorf Rocket, without copying any of them: acid basses, leads, one-key chords and arpeggios. Its oscillators (one to eight saws with detune, intervals and chords, hard sync or pulse width modulation), envelopes, LFO and tempo-synced arpeggiator are C++, run at four times the host rate; its self-oscillating 12 dB/octave low-pass, band-pass and high-pass filter, its Boost saturation and its output level are written in Faust in `dsp/fusee.dsp`.

#### [LA500A](https://github.com/Slowbass/LA500A)

<div><a href="https://github.com/Slowbass/LA500A"><img width="60%" class="mx-auto d-block" src="img/la500a.jpg" alt="LA500A compressor interface with an analog-style meter and compression controls"></a> </div>

[LA500A](https://github.com/Slowbass/LA500A) is a JUCE plugin that simulates the JLM Audio LA500A optical compressor and its BIO500v2 input/output board. The audio processing is written in Faust in `dsp/la500a.dsp` and compiled to C++ for the plugin.

#### [SpectralFX](https://github.com/Slowbass/SpectralFX)

<div><a href="https://github.com/Slowbass/SpectralFX"><img width="60%" class="mx-auto d-block" src="img/spectralfx.jpg" alt="The SpectralFX panel: Spectre, Résonateur, Mouvement and Sortie sections of knobs"></a> </div>

[SpectralFX](https://github.com/Slowbass/SpectralFX) is an experimental effect that turns any source into metallic drones and tuned textures: a phase vocoder in C++ freezes, smears, thins, scatters, stretches or shifts the spectrum, then a "dirty resonator" written in Faust in `dsp/resonateur.dsp` tunes it to a note and a chord, with four resonators per channel (a tuned delay loop with all-pass filters for a metallic sound, a brightness filter and soft saturation inside the loop), followed by saturation. A slow modulator, free or synced to the host tempo, moves the settings and can refreeze the spectrum at each cycle.

#### [Stringmachine](https://github.com/Slowbass/Stringmachine)

<div><a href="https://github.com/Slowbass/Stringmachine"><img width="60%" class="mx-auto d-block" src="img/stringmachine.jpg" alt="The Stringmachine panel: a large Caractère knob, eight smaller knobs and a keyboard"></a> </div>

[Stringmachine](https://github.com/Slowbass/Stringmachine) is an instrument that does only string pads, with eight knobs and a volume; its Caractère knob goes from the warm strings of an analog synthesizer, in the spirit of the Prophet, to the hazy strings of a string machine, in the spirit of the Solina. All its sound is written in Faust in `dsp/stringmachine.dsp`: `process` is one voice (three saws spread in stereo, a pulse and a sub-octave or an upper octave, a 24 dB/octave filter, an envelope and flaws of its own controlled by Âge), and `effect` the worn tape and the three-line ensemble chorus applied to all twelve voices.

### [SNES Echo Simulator](https://github.com/nyanpasu64-backup/snes-echo)

<div><a href="https://github.com/nyanpasu64-backup/snes-echo"><img width="60%" class="mx-auto d-block" src="img/snes-echo.png"></a> </div>

SNES Echo is an cross-platform audio processing plugin, written in Faust. It simulates the SNES SPC700 DSP reverb/echo effect. This plugin does not strive for bit-accuracy and overflow handling, but instead being audibly indistinguishable for "normal" SPCs.

### sonejostudios

A set of tools written using Faust.

#### [DeLooper](https://github.com/sonejostudios/DeLooper)

<a href="https://github.com/sonejostudios/DeLooper"><img width="30%" class="mx-auto d-block" src="img/DeLooper.png"></a>

DeLooper by [Vincent Rateau](https://github.com/sonejostudios) (GPL-3.0) is a sample-accurate looper and delay: the loop length is set freely or snapped to whole beats of an incoming MIDI clock, parts of the loop can be erased, and a feedback control turns it into a delay. It is a single program, `DeLooper.dsp`, holding up to 32 seconds in a `de.fdelay` line and measuring the tempo from `[midi:clock]` messages; the README builds it as a JACK application with `faust2jaqt -midi`.

#### [faustdrumseq](https://github.com/sonejostudios/faustdrumseq)

<a href="https://github.com/sonejostudios/faustdrumseq"><img width="40%" class="mx-auto d-block" src="img/faustdrumseq.png"></a>

faustdrumseq by [Vincent Rateau](https://github.com/sonejostudios) (LGPL-3.0) is a 16-step drum sequencer for kick, hi-hat and snare, with a row of step checkboxes per instrument, a tempo slider and a volume knob per voice. It was written to try Faust's `soundfile` primitive, then new: `drumsequencer.dsp` loads the three WAV samples of the repository into one `soundfile` and replays each from its start when its step comes, the steps being counted with `ba.beat` and `ba.pulse_countup_loop`; it is built with `faust2jaqt -soundfile`.

#### [MidiClockClick](https://github.com/sonejostudios/MidiClockClick)

<a href="https://github.com/sonejostudios/MidiClockClick"><img width="30%" class="mx-auto d-block" src="img/midiclockclick.png"></a>

MidiClockClick by [Vincent Rateau](https://github.com/sonejostudios) (GPL-3.0) is a metronome driven by MIDI clock: it starts and stops with MIDI start and stop messages, counts the 24 clock pulses of each beat, and accents every Nth beat with a click an octave higher, played by one of four oscillators (square, triangle, saw or sine), with level and pan. The whole metronome is `midiclockclick.dsp`, which reads the clock through the `[midi:clock]`, `[midi:start]` and `[midi:stop]` metadata.

#### [Mixer4x](https://github.com/sonejostudios/Mixer4x)

<a href="https://github.com/sonejostudios/Mixer4x"><img width="40%" class="mx-auto d-block" src="img/mixer4x11.png"></a>

A simple 4-channel stereo mixer. The main goal is to use it as a submixer on a 4 channel track, but you can use it everywhere you need a small 4 channel stereo mixer.

#### [Panoramix](https://github.com/sonejostudios/Panoramix)

<a href="https://github.com/sonejostudios/Panoramix"><img width="40%" class="mx-auto d-block" src="img/panoramix.png"></a>

Panoramix by [Vincent Rateau](https://github.com/sonejostudios) (GPL-3.0) automates stereo balance and volume: a tempo-synchronized LFO (sine, triangle, saw, square or random) moves the sound in the panorama or modulates its level, with bandwidth, smoothing, make-up gain, a stereo balance meter and clip indicators. It is a single program, `Panoramix.dsp`, built as a JACK application with `faust2jaqt` or as an LV2 plugin, released with seven LV2 presets such as ducking and shutter.

#### [SuperBeatRepeater](https://github.com/sonejostudios/SuperBeatRepeater)

<a href="https://github.com/sonejostudios/SuperBeatRepeater"><img width="40%" class="mx-auto d-block" src="img/SuperBeatRepeater.png"></a>

Beat Repeater with Sidechain Beat Recognation and Midi-Clock Sync. Very useful i.e to add musical diversity by looping short parts of the stream (i.e drums).

#### [SuperCutSequencer](https://github.com/sonejostudios/SuperCutSequencer)

<a href="https://github.com/sonejostudios/SuperCutSequencer"><img width="50%" class="mx-auto d-block" src="img/SuperCutSequencer.png"></a>

Cut "On/Off" Sequencer (8 steps with smooth) synced to Midi-Clock Beats and Midi-Clock Start/Stop. Very useful i.e to add musical diversity in looped tracks (very nice with i.e bass lines).

#### [XYMatrix](https://github.com/sonejostudios/XYMatrix)

<a href="https://github.com/sonejostudios/XYMatrix"><img width="60%" class="mx-auto d-block" src="img/xymatrix.png"></a>

XY Surround Matrix for one Source (Mono Input) with 4 Outputs (Left, Right, Surround Left, Surround Right) and Position Lock.

### [Stompbox](https://github.com/mikeoliphant/Stompbox)

<div><a href="https://github.com/mikeoliphant/Stompbox"><img width="60%" class="mx-auto d-block" src="img/stompbox.png" alt="Stompbox's pedalboard interface: an amplifier, effect pedals and their knobs"></a> </div>

[Stompbox](https://github.com/mikeoliphant/Stompbox) by Mike Oliphant, author of [FaustVST](#faustvst) (GPL-3.0), is a guitar amplification and effects application arranged as a digital pedalboard. It runs as a VST3 plugin, or as a headless JACK client with a remote user interface on desktop or Android, which its author uses on a Raspberry Pi 4 pedalboard. Many of its effects, such as the wah, delay and reverb, are generated with Faust, some of them based on [guitarix](https://github.com/brummer10/guitarix).

### [Sunsetter](https://github.com/jeremyclarkofficial/sunsetter)

<div><a href="https://github.com/jeremyclarkofficial/sunsetter"><img width="60%" class="mx-auto d-block" src="img/sunsetter.jpg" alt="Sunsetter panel with four columns of Type, Pre-Delay, Size, Decay, Dry and Wet knobs and the three Harmonic knobs, here on the Basic Haunt preset"></a> </div>

[Sunsetter](https://github.com/jeremyclarkofficial/sunsetter) by [Jeremy Clark (2182kHz)](https://github.com/jeremyclarkofficial) (AGPL-3.0) is a free multi-band reverb for macOS, as an Audio Unit and a VST3 plugin. It splits the audio into four bands at 200, 700 and 2000 Hz, gives each band its own reverb (room, plate, hall, lush or shimmer) with its own pre-delay, size, decay and mix, and sums the bands into a harmonic saturator. The whole DSP is one Faust program, `Sunsetter.dsp`, built on `re.jpverb` with `fi.lowpass` and `fi.highpass` crossovers, `de.fdelay` pre-delays, `ef.transpose` for the shimmer and a `ma.tanh` saturator; the JUCE wrapper reads the parameters, their ranges and their defaults from the `.dsp` file.

### Swag plug-ins

The [Swag plug-ins](https://github.com/sbOogway/swag-plugins) by [Mattia Papaccioli](https://mattiapapaccioli.com) (no license stated) are three VST3 plugins for Windows, built with [iPlug2](#iplug2) and tried in FL Studio, whose DSP is written in Faust.

#### [SwagFaust](https://github.com/sbOogway/swag-plugins/tree/main/SwagFaust)

SwagFaust is a stereo effect and, as SwagFaust Synth, an instrument, both programmed in Faust while they run. The plugin embeds the Faust compiler: its LLVM backend, called through the C API of `faust.dll`, compiles the code in the background, and iPlug2's `IPlugFaust` swaps the running DSP; an error is shown at its line while the last working version keeps playing. The first 64 sliders, buttons and menus become automatable parameters. In the synth, `process` is one voice played through `freq`, `gain` and `gate` and made polyphonic by `mydsp_poly`, with an optional `effect` after the voices. The editor, built on Scintilla, colours and folds the code with [tree-sitter-faust](#tree-sitter-faust), and completes and documents the functions of the Faust libraries. Its examples include [KBVerb](#kbverb).

#### [SwagHumanizer](https://github.com/sbOogway/swag-plugins/tree/main/SwagHumanizer)

SwagHumanizer gives audio the defects of analog equipment: slow random pitch drift with its own LFOs, timing jitter like the wow and flutter of tape, saturation in the manner of a triode, a push-pull stage, a cassette or a transformer, noise that follows the signal, tape dropouts, vinyl crackle and a spring reverb. All of its DSP is one Faust program, `SwagHumanizer.dsp`. The panels are wired with patch cables drawn on the interface, in series or in parallel, and the plugin keeps the same latency for every patch.

#### [SwagLUFS](https://github.com/sbOogway/swag-plugins/tree/main/SwagLUFS)

SwagLUFS is a loudness meter following EBU R128 and ITU-R BS.1770-4: integrated, short-term and momentary loudness, loudness range and true peak, with a 60-second history. Its per-sample work is done in Faust by `SwagLUFS.dsp`, a K-weighting filter designed for the sample rate and the 4x oversampled true-peak filter, compiled to C++ at build time so that the plugin needs no libfaust; the windows, the gating and the histograms are in C++. A test script checks it against the EBU Tech 3341 and 3342 signals at 44.1, 48 and 96 kHz.

### [Swanky Amp](https://github.com/resonantdsp/swankyamp)

<a href="https://github.com/resonantdsp/swankyamp"><img width="70%" class="mx-auto d-block" src="img/swankyamp.png"></a>

Swanky Amp is a tube amplifier simulation DSP plugin which aims to capture the details in the dynamics of tube amplifiers. The DSP is primarily written in [Faust](https://faust.grame.fr/), whereas the UI is written in C++ using the [JUCE](https://www.juce.com). Follow the [demo here](https://www.youtube.com/watch?v=pz3v87VMQfk). A commercial version is [available here](https://www.resonantdsp.com/swankyamp/).

### [Tailwind](https://github.com/SeedyROM/tailwind), [Scomeotrope](https://github.com/SeedyROM/scomeotrope) and [Optomotrist](https://github.com/SeedyROM/optomotrist)

<div><a href="https://github.com/SeedyROM/tailwind"><img width="60%" class="mx-auto d-block" src="img/tailwind.jpg" alt="The Tailwind reverb plugin window: knobs for mix, decay, pre-delay, diffusion, damping, filters, modulation, saturation and freeze"></a> </div>

[Tailwind](https://github.com/SeedyROM/tailwind), [Scomeotrope](https://github.com/SeedyROM/scomeotrope) and [Optomotrist](https://github.com/SeedyROM/optomotrist) by [Zack Kollar](http://seedyrom.io) (AGPL-3.0) are three audio effect plugins, VST3, AU and standalone, for macOS, Windows and Linux. Tailwind is a long-tail reverb inspired by the BigSky pedal: an 8×8 feedback delay network with Hadamard mixing, frequency-dependent damping, modulated delay lines, input diffusers, an echo and a freeze mode. Scomeotrope is a lo-fi tape channel, with hiss that follows the bass of the signal, a compressor, a 12AX7 triode stage, and wow and flutter. Optomotrist emulates an LA-2A optical compressor whose T4 cell releases more slowly after sustained gain reduction. The DSP of each plugin is a single Faust file in a JUCE plugin. A Python script shared by the three compiles it to C++ and reads the JSON description of its controls to generate the JUCE parameters and the bridge that copies their values into the Faust class.

### [tamgamp.lv2](https://github.com/sadko4u/tamgamp.lv2)

<div><a href="https://github.com/sadko4u/tamgamp.lv2"><img width="55%" class="mx-auto d-block" src="img/tamgamp.png"></a>  </div>

Tamgamp (Rhymes with: "Damage Amp") is a LV2 guitar amp simulator that provides two plugins, with DSP code [developed with Faust](https://github.com/sadko4u/tamgamp.lv2/tree/master/src):

- Tamgamp - a plugin based on Guitarix DK Builder simulated chains.
- TamgampGX - a plugin based on tuned Guitarix internal amplifiers implementation.

### [Temper JUCE plugin](https://github.com/creativeintent/temper)

<a href="https://github.com/creativeintent/temper"><img width="60%" class="mx-auto d-block" src="img/temper.jpg"></a>

Temper is a digital distortion audio plugin targeting VST, VST3, and AU for OS X and Windows. It builds upon traditional waveshaping techniques using modulated filter coefficients to produce a unique phase distortion. The primary signal processing loop is written with Faust, and compiled with JUCE for the various build targets.

### [Tumult](https://github.com/consint/Tumult)

<div><a href="https://github.com/consint/Tumult"><img width="35%" class="mx-auto d-block" src="img/tumult.png" alt="The Tumult plugin's interface: noise selection, mode, mix, gain and equalizer controls"></a> </div>

[Tumult](https://github.com/consint/Tumult) by [Consistent Interruption](https://www.consint.net) (GPL-3.0) is a VST3 effect that makes noise: it adds one of 100 hand-picked noises, or imported samples, to the signal, played raw, ducked by the signal or following it, to texturize a sound and add warmth and age. It is built with [HISE](#hise) with Faust enabled, and its equalizer filters and noise generator are Faust programs.

### unicornsasfuel plugins

Free and open-source reverbs and dynamics plugins by [unicornsasfuel](https://github.com/unicornsasfuel), written in Faust.

#### [6171_reverb](https://github.com/unicornsasfuel/6171_reverb)

<div><a href="https://github.com/unicornsasfuel/6171_reverb"><img width="25%" class="mx-auto d-block" src="img/6171_reverb.png"></a> </div>

6171_reverb (BSD-3-Clause) is a stereo reverb after designs from 1961 and 1971, which the code attributes to Schroeder and Gerzon: on each channel three all-pass filters in series feed a feedback loop with one more all-pass per channel and an adjustable crosstalk between the channels. The eight delay times, feedback, crosstalk, wet level and output gain are controls. The reverb is [written in Faust](https://github.com/unicornsasfuel/6171_reverb/blob/main/6171_reverb.dsp) and released as a Windows x64 VST3 plugin.

#### [Level Rider](https://github.com/unicornsasfuel/levelrider)

<div><a href="https://github.com/unicornsasfuel/levelrider"><img width="40%" class="mx-auto d-block" src="img/level-rider.png"></a>  </div>

This is an audio plugin [written in Faust](https://github.com/unicornsasfuel/levelrider/blob/main/levelrider.dsp) that automates gain level adjustments, based on a target gain level, a time window over which overall loudness is calculated via RMS, and a maximum adjustment threshold.

This plugin is comparable to Waves Vocal Rider or Waves Bass Rider in its functionality, but is free and open-source.

#### [Reverb Trickery](https://github.com/unicornsasfuel/reverb_trickery)

<div><a href="https://github.com/unicornsasfuel/reverb_trickery"><img width="35%" class="mx-auto d-block" src="img/reverb-trickery.png"></a>  </div>

A free, open source audio plugin implementing various creative reverb effects, including octave-shifted, distorted, hi-pass/low-passed, gated, and narrowing reverb, [coded in Faust](https://github.com/unicornsasfuel/reverb_trickery/blob/main/reverbtrickery.dsp).

#### [Satuverb](https://github.com/unicornsasfuel/satuverb)

<div><a href="https://github.com/unicornsasfuel/satuverb"><img width="50%" class="mx-auto d-block" src="img/satuverb.png"></a> </div>

Satuverb is a flexible reverb that has many creative and natural sounding uses, produced by request for FBPM. It has a saturator and EQ controls inside the reverberator, which apply every time the signal is fed back. This causes the effects to grow more extreme as the reverb tail trails off. Satuverb's reverberator is based on Jon Dattorro's 1997 design and [written in Faust](https://github.com/unicornsasfuel/satuverb/blob/main/satuverb.dsp).

#### [Whetstone Transient Shaper](https://github.com/unicornsasfuel/whetstone)

<div><a href="https://github.com/unicornsasfuel/whetstone"><img width="30%" class="mx-auto d-block" src="img/whetstone.png"></a>  </div>

A free, open source transient shaping audio plugin that operates on a specified frequency band. Whetstone will extract a certain frequency band based on a low cutoff and high cutoff that you choose, apply transient shaping to it, and then reintegrate the shaped band back into the original signal.

This plugin is meant to be comparable to the excellent Spiff plugin in its core functionality, but lacks many of the nice features and polished UI. The DSP is [coded in Faust](https://github.com/unicornsasfuel/whetstone/blob/main/whetstone.dsp).

### [Verber](https://github.com/itsnestee/Verber)

<div><a href="https://github.com/itsnestee/Verber"><img width="35%" class="mx-auto d-block" src="img/verber.png"></a> </div>

Verber is a simple audio plugin tool with a Sweet, Lushy reverb processor. It is a portolio project built in JUCE and HISE, with the DSP [in Faust](https://github.com/itsnestee/Verber/blob/main/DspNetworks/CodeLibrary/faust/JpRevTest.dsp).

### [ZorakAudio Experimental Plugins](https://github.com/ZorakAudio/ZorakAudio-Experimental-Plugins)

<div><a href="https://github.com/ZorakAudio/ZorakAudio-Experimental-Plugins"><img width="70%" class="mx-auto d-block" src="img/zorakaudio-studio-channel.gif" alt="ZorakAudio Studio Channel combining a JSFX/EEL2 interface with Faust DSP" loading="lazy"></a> </div>

A collection of experimental open-source audio plugins by ZorakAudio. Each plugin is a standalone exploration of perceptual and psychoacoustic DSP ideas, focused on safe behavior, minimal controls, and unconventional solutions to real-world audio problems.

Its [DSP-JSFX toolchain](https://github.com/ZorakAudio/ZorakAudio-Experimental-Plugins/blob/main/docs/DSP-JSFX-Guide.md) combines JSFX/EEL2 and Faust in a single program, with shared parameters and support for AOT and JIT compilation workflows. EEL2 handles setup, controls and GFX drawing, while embedded `@faust` sections provide the audio processing. The bridge imports sliders and setup values into Faust automatically and can export Faust signals back to EEL2 for metering. The project packages plugins as VST3 and CLAP through JUCE; built plugins require no Faust installation or compilation during playback.

The [Studio Channel example](https://github.com/ZorakAudio/ZorakAudio-Experimental-Plugins/issues/5#issuecomment-6051208598), shown above, pairs an EEL2 interface with a Faust processing chain: EQ, saturation, linked stereo compression, wet/dry mixing and output gain. Its twelve controls remain host-automatable, and Faust supplies the input/output levels and gain-reduction meters displayed by GFX. ZorakAudio reports performance improvements in some existing JSFX/EEL2 plugins by moving selected DSP work into Faust.

## Instruments and synthesizers

Synthesizers, physical models, drum machines and other playable instruments, as plugins or apps.

### [Abdicant instruments](https://github.com/JRice/abdication)

<div><a href="https://github.com/JRice/abdication"><img width="60%" class="mx-auto d-block" src="img/abdication.jpg" alt="The panel of the Abdication polysynth: oscillators, noise, transient, mix, drive, filter, envelope and modulators"></a> </div>

[Abdicant instruments](https://github.com/JRice/abdication) by Jeremy Rice (MIT) is a set of eleven personal synthesizers and effects, built as CLAP and VST3 plugins on nih-plug and published as they are, with no support. Four of them are written in Faust and compiled to Rust, the generated code being committed so that building needs no Faust: Abdication, a polysynth with dual and wavetable oscillators, a saturating morphing filter and per-voice modulators; ABDrum, a drum voice per instance; and two effects, Alternatives and Calls, which add random bumps and holes in the spectrum, or whistles, on the harmonics of the notes played. The other seven are hand-written Rust.

### [b259wf](https://github.com/georgezachos/b259wf)

<div><a href="https://github.com/georgezachos/b259wf"><img width="40%" class="mx-auto d-block" src="img/b259wf.png"></a>  </div>

This is a model of the "tibre" circuit of the Buchla 259 Complex Wave Generator, made in [Faust](http://faust.grame.fr/). The model follows the circuit modelling
as seen on the paper [Virtual Analog Buchkla 259 wavefolder](http://www.dafx17.eca.ed.ac.uk/papers/DAFx17_paper_82.pdf), using 5 folds.

The proposed 2-point BLAMP antialiasing method has been attempted for arbitrary sources as shown [here](http://dafx16.vutbr.cz/dafxpapers/18-DAFx-16_paper_33-PN.pdf), but it is
not sufficient for high frequencies and/or more complex signals. Instead, filtering and light cubic nonlinearity distiorion has been used to round corners and for
clipping.

The user interface consists of the controls **fold** for the folding amount, **offset** for offseting the signal before folding, and **lowpass** as a final stage one-pole filtering to control the character (too much folding might introduce unwanted higher harmonics for certain signals). The final output is dc-blocked.

### Bart Brouns

[Bart Brouns](https://magnetophon.nl) ([magnetophon](https://github.com/magnetophon)) writes synthesizers, compressors and limiters in Faust; some of his building blocks also live in the Faust libraries.

#### [DigiDrie](https://github.com/magnetophon/DigiDrie)

<div><a href="https://github.com/magnetophon/DigiDrie"><img width="65%" class="mx-auto d-block" src="img/digidrie.jpg" alt="The DigiDrie synthesizer's interface, with its oscillator, filter, macro and modulation controls"></a> </div>

[DigiDrie](https://github.com/magnetophon/DigiDrie) is a "monster" monophonic synthesizer written in Faust (AGPL-3.0), also built as a plugin with DPF. Four CZ-style phase-distortion oscillators, each with nine waveforms and phase-locked to a master oscillator, are crossfaded for vector synthesis, and the phase signal can go through a mix of Moog, Oberheim and MS-20 style lowpass filters before reaching the oscillators. The synthesizer is fully stereo, every parameter having a left-right difference control, and each parameter can be morphed between eight macro settings arranged as a cube, the macros being modulated by envelopes and LFOs.

#### [faustCompressors](https://github.com/magnetophon/faustCompressors)

[faustCompressors](https://github.com/magnetophon/faustCompressors) (GPL-3.0) is a Faust library of compressor building blocks, compressors and general utilities: any number of channels, adjustable link from multi-mono to fully linked, adjustable knee, a true RMS detector with an optimized algorithm, feed-forward, feedback and hybrid topologies, and attack and release that can be placed before or after the gain computer.

#### [lamb](https://github.com/magnetophon/lamb-rs)

<div><a href="https://github.com/magnetophon/lamb-rs"><img width="60%" class="mx-auto d-block" src="https://raw.githubusercontent.com/magnetophon/lamb-rs/main/images/lamb.png"></a> </div>

A lookahead compressor/limiter that's soft as a lamb, written in Faust and Rust. Lamb was made with these goals in mind:

- Be as clean as possible
- Give the user full control over the character with the minimum amount of knobs.

#### [LazyLimiter](https://magnetophon.github.io/LazyLimiter/)

<div><a href="https://magnetophon.github.io/LazyLimiter/"><img width="45%" class="mx-auto d-block" src="img/lazylimiter.jpg" alt="Plot of the LazyLimiter attack curve, gain from 0 to 1 rising steeply near the end for an attack percentage of 50"></a> </div>

[LazyLimiter](https://github.com/magnetophon/LazyLimiter) (GPL-2.0) is a clean yet fast lookahead brick-wall limiter written in Faust. It starts fading down before each peak, with a fade between linear and strongly exponential, does not fade up if it must soon go down again, and has an elaborate automatic release that sets a musical trade-off between clean and loud, so that sine waves have no distortion even in the low bass. The price is heavy CPU use and 186 ms of latency by default.

#### [VoiceOfFaust](https://magnetophon.github.io/VoiceOfFaust)

<div><a href="https://magnetophon.github.io/VoiceOfFaust"><img width="50%" class="mx-auto d-block" src="img/voiceoffaust.jpg" alt="VoiceOfFaust window with the analyzer, FMvocoder synth parameters, input compression, multiband de-esser and routing knobs"></a> </div>

[VoiceOfFaust](https://github.com/magnetophon/VoiceOfFaust) (AGPL-3.0) turns any monophonic sound into a synthesizer, preserving the pitch and spectral dynamics of the input; its author mostly uses it to turn a voice into a singing robot. Driven by an external pitch tracker, it offers seven synthesizer and two effect algorithms written in Faust: a channel vocoder with a super-saw that crossfades to a super-pulse and an elaborate feedback and distortion matrix around its filters, and vocoders built on oscillators with controllable formants, CZ resonant, PAF, FM and FOF, ported from Pure Data patches by Mike Moser-Booth and Miller Puckette and from code by Chris Chafe and Michael Jørgen Olsen, with a compressor/expander after Katja Vetter.

### [Counter](https://github.com/jeffehobbs/counter)

[Counter](https://github.com/jeffehobbs/counter) by [Jeff Hobbs](https://jeffehobbs.github.io/) (MIT) is a Mac application that builds canons out of fourteen physically modeled string instruments, after the devices of Steve Reich's _Electric Counterpoint_: canon at the unison, voices built up by substitution, resulting patterns and metric ambiguity. The loops are written by the app, and offsets, loop lengths, key, metre and the material of the strings can be changed while it plays. Each string is `Faust/string.dsp`, a dual-polarization plucked-string waveguide; its generated C++ is checked in, so the app builds without Faust installed.

### [Drty Drums](https://github.com/noonesimg/drty-drums)

<div><a href="https://github.com/noonesimg/drty-drums"><img width="50%" class="mx-auto d-block" src="img/drty-drums.png"></a>  </div>

Drty Drums by [noonesimg](https://github.com/noonesimg) (no license stated) is an unfinished four-voice drum machine based on FM synthesis, with kick, snare, hi-hat and cowbell voices, each with color, decay, noise and drive macros, followed by a mixer, reverb and delay sends and a compressor. The sound engine is [made in Faust](https://github.com/noonesimg/drty-drums/tree/main/dsp): `main.dsp` combines the voices of `fmdrum.lib` and the effects of `fxblock.lib` (`re.stereo_freeverb`, `co.compressor_mono`), and `build_clib.sh` compiles them into the `DSP.h` of a JUCE app and VST3, whose preset manager is not finished.

### [drumbox](https://drumbox.app/)

<div><a href="https://drumbox.app/"><img width="30%" class="mx-auto d-block" src="img/drumbox.png"></a>  </div>

<span class="badge badge-success">Commercial</span> drumbox is a fun and powerful drum synthesizer for your Android device. Start from a preset and tweak the sounds and appearance to make it your own.
Freestyle on the drum pads, record a sequence or both...it's up to you!

### [drumvoice](https://git.sr.ht/~kdsch/drumvoice)

<div><a href="https://git.sr.ht/~kdsch/drumvoice"><img width="90%" class="mx-auto d-block" src="img/drumvoice.png"></a> </div>

Drumvoice is a percussion instrument LV2 plugin. Drumvoice can also make lots of other percussion sounds, like kick drums, toms, single hand claps, and all kinds of smaps and blinks. The DSP is [written in Faust](https://git.sr.ht/~kdsch/drumvoice/tree/master/item/drumvoice.dsp).

### [Elastic Overtones Organ](https://github.com/barineco/elastic-ovetones-organ)

[Elastic Overtones Organ](https://github.com/barineco/elastic-ovetones-organ) by [barineco](https://github.com/barineco) (MIT) is a drawbar organ synthesizer in the manner of the Hammond, with thirteen drawbars, nine of them Hammond-compatible, that can be switched to Elastic Overtones tuning, a system proposed in a [paper](https://arxiv.org/abs/2601.08074) in which the octave ratio of 2 becomes about 1.9726, so that the fifths of twelve-tone equal temperament are perfect. The organ is written entirely in Faust: an additive engine sums sine partials whose ratios and pitches follow the chosen tuning, each partial placed in the stereo field according to its frequency, with Hammond or pipe organ attacks, followed by a filter, reverb, tremolo, vibrato, Leslie and chorus. It is a 32-voice MIDI instrument built with `faust2caqt` and `faust2juce`, released as AU, VST3 and standalone builds for macOS, and two renderings of Bach's Toccata and Fugue BWV 538, one in each tuning, come with it.

### [Faug](https://github.com/t2techno/Faug)

<div><a href="https://github.com/t2techno/Faug"><img width="60%" class="mx-auto d-block" src="img/faug.png"></a>  </div>

A Minimoog Model D emulation with the DSP portion written in Faust and using [JUCE](https://www.juce.com) framework. Moog + Faust = Faug.

### [faust-acid](https://sletz.github.io/faust-acid/)

<div><a href="https://sletz.github.io/faust-acid/"><img width="60%" class="mx-auto d-block" src="img/faust-acid.jpg" alt="The web page while the demo plays: the response of the filter, the knobs, the sixteen steps and a keyboard"></a> </div>

[faust-acid](https://sletz.github.io/faust-acid/) by [Stéphane Letz](https://github.com/sletz) (GPL-3.0, [source](https://github.com/sletz/faust-acid)) ports [Open303](https://github.com/RobinSchmidt/Open303) by Robin Schmidt to Faust, following [Acid Reign](https://github.com/chmaha/DSP-Ports-JSFX), its JSFX version by chmaha: an acid bass synthesizer and its sixteen-step sequencer, computed from a model of their circuits, with no recording played. The library `acid.lib` holds a saw-to-square oscillator, a four-pole ladder filter with a high-pass in its feedback, oversampled four times, accents that build up, slides between notes, and the sequencer with sixteen patterns, all in Faust. `dsp/acid.dsp` is what the page and the plugin run, `dsp/voice.dsp` the synthesizer alone. It compiles with [faust-rs](https://github.com/grame-cncm/faust-rs) and the C++ compiler, runs as an iPlug2 plugin (VST3, CLAP, AU, standalone) and as a WebAssembly page, and is checked against the original JSFX.

### [faust-ceezy](https://sletz.github.io/faust-ceezy/web/)

<div><a href="https://sletz.github.io/faust-ceezy/web/"><img width="60%" class="mx-auto d-block" src="img/faust-ceezy.jpg" alt="The Ceezy panel in the browser: LCD with the tone name, tone memories, the wave, key follow and envelope sliders of the two lines, performance knobs and a keyboard"></a> </div>

[faust-ceezy](https://sletz.github.io/faust-ceezy/web/) by [Stéphane Letz](https://github.com/sletz) (ISC, [source](https://github.com/sletz/faust-ceezy)) ports [ceezy](https://github.com/kunitoki/ceezy) by kunitoki, a phase distortion synthesizer after the Casio CZ-101 written as a Cmajor patch, to Faust: two lines of oscillators bent by phase distortion with 8-step envelopes for pitch, waveshape and volume, ring modulation or noise, vibrato, portamento, and the 32 tones of the original. `dsp/ceezy.dsp` is one voice with the 144 parameters of the patch, and `dsp/effect.dsp` the output stage; faust-rs compiles them, with the second line under `ondemand`. Differential tests against `cmaj render` match the original within −60 dB on 241 cases, and the port runs in the browser as WebAssembly and as a JUCE plugin with the same panel.

### [faust-fablesynth](https://sletz.github.io/faust-fablesynth/web/)

<div><a href="https://sletz.github.io/faust-fablesynth/web/"><img width="60%" class="mx-auto d-block" src="img/faust-fablesynth.jpg" alt="The EDIT page of the FableSynth WT-1 plugin: two wavetable oscillators drawn in perspective, the sub and noise, the filter response, amplitude and modulation envelopes, an LFO shape and a keyboard"></a> </div>

[faust-fablesynth](https://sletz.github.io/faust-fablesynth/web/) by [Stéphane Letz](https://github.com/sletz) (AGPL-3.0, [source](https://github.com/sletz/faust-fablesynth)) ports the WT-1 wavetable synthesizer of [FableSynth](https://github.com/georgi/fablesynth) to Faust: two morphing wavetable oscillators with ten warp modes and unison, two filters, three envelopes, four LFOs, a 16-slot modulation matrix, an effect chain with an 8× oversampled drive, tape echo and reverbs, and the 69 factory presets. `dsp/fablesynth.dsp` is one voice and `dsp/effect.dsp` the effect chain. Both are compiled by faust-rs, and the voice wraps what a patch does not use in `ondemand`, so that it costs a few percent of a core. The port is compared with the original engine on every preset, and runs in the browser as WebAssembly and as a JUCE plugin.

### [faust-forklift](https://sletz.github.io/faust-forklift/)

<div><a href="https://sletz.github.io/faust-forklift/"><img width="60%" class="mx-auto d-block" src="img/faust-forklift.jpg" alt="The plugin: the row of tines and their pickups, the four instrument buttons, the Tines, Case and Vibrato knobs and a keyboard"></a> </div>

[faust-forklift](https://sletz.github.io/faust-forklift/) by [Stéphane Letz](https://github.com/sletz) (GPL-3.0, [source](https://github.com/sletz/faust-forklift)) ports [Frodhes](https://github.com/leonardoMirabal/frodhes) by Leonardo Mirabal to Faust, following [Fork Lift](https://github.com/chmaha/DSP-Ports-JSFX), its JSFX version by chmaha: a tine electric piano of the 1970s computed from a physical model, with no recording played, the companion of [faust-wurli](#faust-wurli). The library `forklift.lib` models each of the 88 tines with the four partials of the rod and its tone bar, the blow of the hammer, the magnetic pickup whose flux gives loud notes their bark, and the cabinets of four instruments (stage, suitcase, early felt, bright preamplifier) with their vibrato and tremolo. It needs [faust-rs](https://github.com/grame-cncm/faust-rs), which computes what a strike sets in `ondemand`. An iPlug2 plugin (VST3, CLAP, AU, standalone) and a WebAssembly page run it, checked against the original JSFX.

### [faust-kickback](https://sletz.github.io/faust-kickback/)

<div><a href="https://sletz.github.io/faust-kickback/"><img width="55%" class="mx-auto d-block" src="img/faust-kickback.jpg" alt="The web page while the demo plays: the sixteen instruments of the kit 80, their knobs, and the steps of a rhythm"></a> </div>

[faust-kickback](https://sletz.github.io/faust-kickback/) by [Stéphane Letz](https://github.com/sletz) (AGPL-3.0, [source](https://github.com/sletz/faust-kickback)) ports [Kick Back](https://github.com/chmaha/DSP-Ports-JSFX), chmaha's JSFX version of [Mz808](https://github.com/simozzer/Mz808) by Simon Moscrop and of the drum machine of [KoniSynth](https://github.com/k0n1m4k1/KoniSynth) by k0n1m4k1, to Faust: three analog rhythm machines and their sequencer, computed from models of their circuits, the companion of [faust-acid](#faust-acid). In the library `kickback.lib`, a short pulse strikes resonators, six square waves give the metal of the cymbal, cowbell and hats, and the rest is filtered noise; the kit 80 has sixteen instruments, the kits 78 and 66 fifteen each, and the sequencer 29 rhythms with swing and accents, all in Faust. It compiles with [faust-rs](https://github.com/grame-cncm/faust-rs) and the C++ compiler, and runs as an iPlug2 plugin (VST3, CLAP, AU, standalone) and as a WebAssembly page.

### [FaustSynth](https://github.com/ZhiyuAlexZhang/FaustSynth)

<div><a href="https://github.com/ZhiyuAlexZhang/FaustSynth"><img width="40%" class="mx-auto d-block" src="img/FaustSynth.jpg"></a> </div>

Welcome to FaustSynth, a AU/VST monophonic synthesizer built with the Faust programming language. This is the project deliverable for PAT 481: Independent Study in Fall 2023.

### [faust-tonewheel](https://sletz.github.io/faust-tonewheel/)

<div><a href="https://sletz.github.io/faust-tonewheel/"><img width="60%" class="mx-auto d-block" src="img/faust-tonewheel.jpg" alt="The plugin: the horn and drum dials, the percussion, vibrato and amplifier controls, the drawbars of both manuals and the pedals, two keyboards and a pedalboard"></a> </div>

[faust-tonewheel](https://sletz.github.io/faust-tonewheel/) by [Stéphane Letz](https://github.com/sletz) (GPL-3.0, [source](https://github.com/sletz/faust-tonewheel)) ports [setBfree](https://github.com/pantherb/setBfree) by Fredrik Kilander, Robin Gareus, Ken Restivo and Will Panther to Faust, following [Lord of the Rinks](https://github.com/chmaha/DSP-Ports-JSFX), its JSFX version by chmaha: a tonewheel organ and its rotary speaker, computed from a model of their parts, with no recording played, after [faust-wurli](#faust-wurli) and [faust-forklift](#faust-forklift). The library `tonewheel.lib` has 91 wheels shared by all the keys and not quite in tune, nine contacts per key that bounce and make the click, crosstalk between neighbouring wheels, the scanner vibrato and chorus, the percussion, a tube overdrive, and a horn and a drum whose sound reaches two microphones straight and from the walls of the cabinet. It compiles with faust-rs and with the C++ compiler of Faust. An iPlug2 plugin (VST3, CLAP, AU, standalone) with the 110 programs of the original and a WebAssembly page run it.

### [faust-tx81z](https://sletz.github.io/faust-tx81z/web/)

<div><a href="https://sletz.github.io/faust-tx81z/web/"><img width="60%" class="mx-auto d-block" src="img/faust-tx81z.jpg" alt="The TX81Z panel in the browser: LCD with the voice name, algorithm chart, four operator strips with knobs, envelope faders and curves, and a keyboard"></a> </div>

[faust-tx81z](https://sletz.github.io/faust-tx81z/web/) by [Stéphane Letz](https://github.com/sletz) (GPL-3.0, [source](https://github.com/sletz/faust-tx81z)) ports the TX81Z example of the Cmajor toolkit, a 4-operator FM synthesizer with 8 algorithms, 8 waveshapes and 8 voices, to Faust. The voice in `dsp/tx81z.dsp` reproduces the Cmajor envelope state machine, oscillators and algorithm matrix sample for sample, and differential tests compare it with the original patch rendered by `cmaj render` on 111 cases. The project builds a JUCE plugin with `faust2juce` and a native editor, and a WebAssembly version compiled with faust-rs that runs the original Cmajor panel on the Faust engine. It also compares the CPU cost of the Cmajor and Faust engines in C++ and with their JIT compilers.

### [faust-vibebrass](https://sletz.github.io/faust-vibebrass/)

<div><a href="https://sletz.github.io/faust-vibebrass/"><img width="60%" class="mx-auto d-block" src="img/faust-vibebrass.jpg" alt="The plugin: the eight chairs of a brass octet, the hall plan with its microphones, the articulations and mutes of the trumpet, a keyboard and rows of knobs"></a> </div>

[faust-vibebrass](https://sletz.github.io/faust-vibebrass/) by [Stéphane Letz](https://github.com/sletz) (GPL-3.0, [source](https://github.com/sletz/faust-vibebrass)) ports [VibeBrass](https://github.com/pemaceelectro-cmd/vibebrass) by Pemace Electro to Faust, after [faust-vibeorgan](#faust-vibeorgan) and [faust-vibestrings](#faust-vibestrings): five physically modelled brass instruments (trumpet, double horn, tenor and bass trombones, tuba) with their mutes, and bands of up to eight players in four halls, with no sample played. The library `vibebrass.lib` has the lips, the mouthpipe and the tube where loud notes steepen into a brassy wave, the bells and mutes, a player and the halls; the bells and halls run under `ondemand` (compiled by faust-rs). The programs run in an iPlug2 plugin (standalone, VST3, CLAP, AU) and in a web page compiled to WebAssembly, and `make parity` subtracts their sound from the original's.

### [faust-vibeorgan](https://sletz.github.io/faust-vibeorgan/)

<div><a href="https://sletz.github.io/faust-vibeorgan/"><img width="60%" class="mx-auto d-block" src="img/faust-vibeorgan.jpg" alt="The console of the plugin, with the drawstops, couplers and keys of the French Romantic organ"></a> </div>

[faust-vibeorgan](https://sletz.github.io/faust-vibeorgan/) by [Stéphane Letz](https://github.com/sletz) (GPL-3.0, [source](https://github.com/sletz/faust-vibeorgan)) ports [VibeOrgan](https://github.com/pemaceelectro-cmd/vibeorgan) by Pemace Electro to Faust: ten physically modelled pipe organs, each in its church, with no sample played. The library `pipeorgan.lib` has flue pipes, whose jet and bore loop runs 4 to 16 times per sample under `ondemand` (compiled by faust-rs), reed pipes, bellows that sag with the pallets held open, a tremulant, and churches made of image sources and feedback delay networks; `church_01.dsp` to `church_10.dsp` are the rooms. The port follows the original's equations sample for sample, and costs about the same CPU. The programs run in an iPlug2 plugin (VST3, CLAP, AU and standalone, released for macOS and Windows) with a console of drawstops and couplers, and in a web page compiled to WebAssembly.

### [faust-vibestrings](https://sletz.github.io/faust-vibestrings/)

<div><a href="https://sletz.github.io/faust-vibestrings/"><img width="60%" class="mx-auto d-block" src="img/faust-vibestrings.jpg" alt="The plugin playing Paganini's Caprice 24 on the violin, with the strings, the finger and the bow drawn"></a> </div>

[faust-vibestrings](https://sletz.github.io/faust-vibestrings/) by [Stéphane Letz](https://github.com/sletz) (GPL-3.0, [source](https://github.com/sletz/faust-vibestrings)) ports [VibeStrings](https://github.com/pemaceelectro-cmd/vibestrings) by Pemace Electro to Faust, after [faust-vibeorgan](#faust-vibeorgan): ten physically modelled string instruments, with no sample played: violin, viola, cello and double bass, classical and folk guitars, two electric guitars and two electric basses. The library `vibestrings.lib` has strings made of delay lines on two axes around the contact point, a finger or pick that slips off, a bow of hair groups that stick and slip on warm rosin, bodies, pickups and their circuit, all the strings meeting at the bridge in one system solved each sample; the contact runs under `ondemand` (compiled by faust-rs), and the halls come from [faust-vibereverb](#faust-vibereverb). It ships fourteen `.dsp` instruments, an iPlug2 plugin (standalone, VST3, CLAP, AU) and a web page, and `make parity` subtracts its sound from the original's.

### [faust-violin](https://sletz.github.io/faust-violin/web/)

<div><a href="https://sletz.github.io/faust-violin/web/"><img width="60%" class="mx-auto d-block" src="img/faust-violin.jpg" alt="The Cremona page in the browser: a 3D violin and bow, the list of pieces and studies, the knobs of the instrument and a keyboard"></a> </div>

[faust-violin](https://sletz.github.io/faust-violin/web/) by [Stéphane Letz](https://github.com/sletz) (AGPL-3.0, [source](https://github.com/sletz/faust-violin)) ports [Cremona](https://github.com/georgi/violin), a physically modelled solo violin written as one HTML page, to Faust, and makes a family of four bowed instruments of it: violin, viola, cello and double bass. The model is a documented Faust library, `bowedstrings.lib`: strings as digital waveguides with stick-slip bow friction, run four times per sample, a modal body of 208 resonators, an optional hall, and a simulated player with bow strokes, vibrato, tremolo and pizzicato. Each instrument is a one-line `.dsp` with its own constants, and `stage.dsp` places the players of a string quartet in a room. faust-rs compiles them, with the strings, the control rate and the body under `ondemand`, and the port matches the original JavaScript model to the last bits of double precision. The original page, with its 3D view, its pieces (Bach for string quartet among them) and its recorded violinist, runs on the programs compiled to WebAssembly, and is also the editor of a JUCE plugin (AU, VST3 and standalone, released for macOS, Windows and Linux) that runs them compiled to C++.

### [faust-wurli](https://sletz.github.io/faust-wurli/)

<div><a href="https://sletz.github.io/faust-wurli/"><img width="60%" class="mx-auto d-block" src="img/faust-wurli.jpg" alt="The plugin: a row of reeds, the Volume, Vibrato and Speaker knobs, the Corrections, 88 keys, Pedal and Panic buttons and a keyboard"></a> </div>

[faust-wurli](https://sletz.github.io/faust-wurli/) by [Stéphane Letz](https://github.com/sletz) (GPL-3.0, [source](https://github.com/sletz/faust-wurli)) ports [OpenWurli](https://github.com/hal0zer0/openwurli) by hal0zer0 to Faust, following [Wurly Bird](https://github.com/chmaha/DSP-Ports-JSFX), its JSFX version by chmaha: a Wurlitzer 200A electric piano computed from a physical model, with no recording played. The library `wurli.lib` models the struck steel reed and its seven partials, the electrostatic pickup whose curve gives loud notes their bark, the two-transistor preamplifier with the lamp and photocell of the vibrato, the push-pull power amplifier and the speaker, each an environment whose fields can be replaced. It needs [faust-rs](https://github.com/grame-cncm/faust-rs): what a strike sets is computed in `ondemand`, and the circuit solvers are loops. One note and the amplifier run in an iPlug2 plugin (VST3, CLAP, AU, standalone) and in a WebAssembly page, checked against the original JSFX.

### [Foo YC20](http://foo-yc20.codeforcode.com/)

<a href="http://foo-yc20.codeforcode.com/"><img class="mx-auto d-block" src="img/yc20.jpg" alt="Card image cap"></a>

The Foo YC20 is an open source implementation of the Yamaha YC-20 combo organ from 1969. Processing for the organ is based on original schematics and measurements from a working specimen. This instrument simulates the circutry as a whole to realisticly reproduce the features and flaws of the real deal.

### [formuls](https://github.com/jrdooley/formuls)

<div><a href="https://github.com/jrdooley/formuls"><img width="60%" class="mx-auto d-block" src="img/formuls.png"></a> </div>

_formuls_ is an experimental electronic musical instrument for synthesising and sculpting sound live!

Using an intuitive, novel touchscreen-based interface, formuls can sculpt primary sounds into kaleidoscopic meshes of finely tuned timbres and pulsating rhythms. Harnessing the power of simple gestural interactions typically used to operate smartphones and tablets, complex sound synthesis techniques are easy to access, control and explore, reducing the required instrumental technique to finger taps, drags and swipes. formuls aims to make synthesis easy for the beginner, while opening up a plethora of creative sonic possibilities to the seasoned sound designer.

This software uses libpd, Faust, [Open Stage Control](https://openstagecontrol.ammd.net) and Python.

### [Halden 6](https://thorstenweberger.github.io/halden6/)

<div><a href="https://github.com/ThorstenWeberGER/halden6"><img width="60%" class="mx-auto d-block" src="img/halden6.jpg" alt="The Halden 6 panel in its Studio skin: LFO, DCO, filter, envelope and chorus sections above a keyboard"></a> </div>

[Halden 6](https://github.com/ThorstenWeberGER/halden6) by [Thorsten Weber](https://github.com/ThorstenWeberGER) (AGPL-3.0) is a six-voice polyphonic synthesizer modeled on the Roland Juno-60, with a chorus, 100 presets, a 16-step arpeggiator and three skins. It runs as a single web page in any browser, phones included, and as a VST3 plugin built with JUCE for Ableton Live on Windows. Both share one Faust program, `dsp/halden6.dsp`: the voice (band-limited oscillators, PWM, sub-oscillator, noise, a 4-pole filter and an envelope written out in Faust, an LFO) and the effect after the voices (high-pass filter, Juno-60 chorus and a limiter), built from the Faust standard libraries and fitted to recordings of a real Juno-60 by Andy Harman. The web version compiles it to WebAssembly with faustwasm in polyphonic mode, the plugin to C++.

### [isospin](https://github.com/aeskildsen/isospin)

[isospin](https://github.com/aeskildsen/isospin) by [Anders Eskildsen](https://anderseskildsen.eu) (AGPL-3.0) is a set of instruments written in Faust, one source each, to be built for several hosts: SuperCollider UGens first, then Pure Data externals and CLAP plugins. Its first instrument, `woodbar.dsp`, is a struck wooden bar (claves, xylophone or marimba) modeled with modes, the damping law of wood and a mallet timed by Hertz contact theory. A script runs Faust with the `supercollider.cpp` architecture to make UGens linked statically into the server, as SuperSonic, SuperCollider in the browser, requires.

### [Jali](https://github.com/hergezod/Jali)

<div><a href="https://github.com/hergezod/Jali"><img width="60%" class="mx-auto d-block" src="img/jali.jpg" alt="The Jali plugin's interface, with its ten knobs"></a> </div>

[Jali](https://github.com/hergezod/Jali) (MIT) is a VST3 instrument inspired by the Malian kora, with no samples: each note is a Karplus-Strong string, played through a three-resonance model of the calabash body, the buzz of the bridge and sympathetic strings tuned to the kora's F Silaba scale, or Sauta. The keyboard is chromatic, so it fits a DAW. The whole voice is two Faust files, `jali_voice.dsp` and `jali_effect.dsp`, written so that the tuning constants at their top can be edited to change the sound; the CMake build fetches Faust.

### [keysynth](https://github.com/max31000/keysynth)

<div><a href="https://github.com/max31000/keysynth"><img width="60%" class="mx-auto d-block" src="img/keysynth.jpg" alt="keysynth web interface: preset browser, a layer with its keyboard range, the Virtual Analog engine with oscillators, filter, envelopes and LFO, the rhythm bar and an on-screen keyboard"></a> </div>

[keysynth](https://github.com/max31000/keysynth) by [Maxim V](https://github.com/max31000) (AGPL-3.0) is a software synthesizer for MIDI keyboards, with a C++ and JUCE engine and a web interface, for Windows and macOS: virtual analog, DX7-style FM, tonewheel and combo organs, electric piano, SFZ sampler and drum synth engines, effects, layers and splits. Its DSP plugins, written in Faust or C++, are reloaded while it plays: Faust plugins, such as a pluck, a Moog filter, a string machine and a tremolo, are compiled at run time with the LLVM backend of libfaust.

### [moForte GeoShred](http://www.moforte.com/)

<a href="http://www.moforte.com/"><img class="mx-auto d-block" src="img/geo.jpg" alt="GeoShred playing grid with its controls"></a>

<span class="badge badge-success">Commercial</span> [moForte GeoShred](http://www.moforte.com/) by [moForte](http://www.moforte.com) is an iOS instrument that plays an electric guitar and other instruments through physical modeling. Faust was used to implement its sound synthesis and processing engine.

### [moForte Guitar](http://www.moforte.com/moforte-guitar-app/)

<a href="http://www.moforte.com/moforte-guitar-app/"><img class="mx-auto d-block" src="img/moforteg.jpg" alt="Three iPhone screens of moForte Guitar: strings, effects chain and song store"></a>

<span class="badge badge-success">Commercial</span> [moForte Guitar](http://www.moforte.com/moforte-guitar-app/) by [moForte](http://www.moforte.com) is an iOS app played as an electric guitar, whose sound synthesis engine is implemented in Faust.

### [Moodscore](https://github.com/JavierBaal/Moodscore)

[Moodscore](https://github.com/JavierBaal/Moodscore) by [Fran Barbero](https://github.com/JavierBaal) (Apache-2.0) is a drone and ambient synthesizer played by conversation, for live mood sessions and film scoring: a mood described to an AI agent connected over the Model Context Protocol ("colder", "something is getting closer") becomes slow musical gestures, a filter closing over forty seconds or a voice fading in, on six drone voices that walk chord progressions with smooth voice leading. The sound engine is a Faust program, `moodscore.dsp`, compiled to Rust: six voices of two detuned sawtooths with slow analog-style drift, a sub sine under the first, a stereo Moog-style ladder low-pass and a reverb whose room can be moved near or far; it knows nothing of moods, which are handled by the Rust director that drives its parameters.

### [MUSS3640 Vocal Synthesiser ](https://github.com/cairnsynth/MUSS3640_Vocal_Synth)

<div><a href="https://github.com/cairnsynth/MUSS3640_Vocal_Synth"><img width="50%" class="mx-auto d-block" src="img/MUSS3640.jpg"></a> </div>

The MUSS3640 Vocal Synthesiser is a standalone application/VST3 plugin developed to allow exploratory synthesis of the singing voice. It implements a combination of formant-wave-function and bandpass synthesis techniques. The DSP is written in Faust.

### [Noisy2](https://www.expressivee.com/88-noisy-two)

<div><a href="https://www.expressivee.com/88-noisy-two"><img width="55%" class="mx-auto d-block" src="img/Noisy2.png"></a> </div>

<span class="badge badge-success">Commercial</span> Noisy 2 merges acoustic and analog resonators into lively sounds. Built for MPE and expression, this synth makes sound design more fun. Modal synthesis comes to Noisy 2 with four new acoustic resonators. The Noise block has also evolved, offering new, meticulously crafted noise types for broader acoustic horizons. The DSP is written in Faust.

### [Nylon](https://github.com/eulervoid/nylon)

<div><a href="https://github.com/eulervoid/nylon"><img width="60%" class="mx-auto d-block" src="img/nylon.jpg" alt="The Nylon synthesizer plugin"></a> </div>

[Nylon](https://github.com/eulervoid/nylon) by [eulervoid](https://eulervoid.com) is a synthesizer plugin (AU, VST3 and standalone) that makes sound from cyclic Bézier paths, with subtractive synthesis and some FM. It was developed and sold at Wave Casual, and released as open source by one of its developers after the company closed, with its licensing removed. Its DSP is written in Faust: the geometric oscillator, ladder filter, amplifiers, modulators, delay and chorus are `.dsp` files compiled to the C++ headers of the JUCE plugin.

### [odo](https://github.com/PatrickReynoldsCoding/odo)

[odo](https://github.com/PatrickReynoldsCoding/odo) by Patrick Reynolds is an Android app (MPL-2.0) that plays Faust instruments from an MPE controller such as the Seaboard BLOCK, over USB or Bluetooth LE, with about 25 ms from note to sound measured on a phone. Its 62 instruments, in six packs (classical; keys and organs; plucked and struck; winds, brass and voices; synthesizers; percussion), come from [mpe-instruments](https://github.com/PatrickReynoldsCoding/faust-mpe-instruments), a set of Faust physical models and synthesizers, one file per sound, which also play on Linux with a host program. Every finger is its own voice: pitch glides, pressure swells and slide shapes the tone, and each instrument declares in its Faust code how it should be heard (reverb and delay sends, tone, drive, touch curve). The app adds split and layer, an MPE arpeggiator, and plays the Faust voices through Oboe.

### [Organum](https://github.com/enemy-alias/organum)

[Organum](https://github.com/enemy-alias/organum) by [enemy-alias](https://github.com/enemy-alias) (no license stated) is a six-voice physical-model synthesizer of rubbed glass and air reeds for macOS and Windows, as AU and VST3 plugins built with JUCE. Played with moisture (CC1), pressure (CC2 or aftertouch) and pitch bend, it can also compose with Kircher's _Arca musarithmica_ and Mozart's dice game. Its voice engine, `dsp/hyalophone.dsp`, is written in Faust and also runs in the Faust IDE: stick-slip friction and air-reed excitations drive dispersive digital waveguides kept in tune by phase-delay compensation, and banks of modal resonators with cross-FM, among them the bowl modes of Rayleigh's thin-ring law and the damping of water in a glass harp. `dsp/fx.dsp` adds rooms, echoes, a granular sand layer and percussion. The project began as Hyalophone, still the name of [its first repository](https://github.com/enemy-alias/hyalophone); [Tympanum](https://github.com/enemy-alias/tympanum) is a beta that starts from the same engine on its way to percussion models.

### [PhysModSynth](https://github.com/Linus62/PhysModSynth)

<div><a href="https://github.com/Linus62/PhysModSynth"><img width="50%" class="mx-auto d-block" src="img/physmodsynth.jpg" alt="PhysModSynth plugin window: the violin resonator with its string display and knobs, body, stereo, chorus, delay and reverb sections, a signal scope and a keyboard"></a> </div>

[PhysModSynth](https://github.com/Linus62/PhysModSynth) by [Linus62](https://github.com/Linus62) (AGPL-3.0) is a 16-voice physical modelling synthesizer, as a VST3 plugin and a standalone program, built for MPE controllers such as the Expressive E Osmose: pressure is the breath of the wind instruments and the bow speed of the violin. Each of its seven resonators is a Faust program in `dsp/`: a plucked or bowed waveguide string, a clarinet, a flute, a saxophone, a violin with bow friction in the feedback loop after Smith and the STK, a simplified trumpet, and a modal bar or bell with eight modes. The models are compiled by Faust into C++ for the JUCE plugin, and the plugin also embeds libfaust with LLVM to compile the user's own `.dsp` files at run time as new instruments, and shows their code and block diagram. The README says that the project was written with the AI assistant Claude.

### [PS-3100 simulation](https://github.com/be-ez/ps3100-sim)

<div><a href="https://blog.xn--4qe.com/ps3100-sim/panel/"><img width="50%" class="mx-auto d-block" src="img/ps3100-sim.png" alt="The full panel of the simulated Korg PS-3100, with all its boards and a keyboard"></a> </div>

[ps3100-sim](https://github.com/be-ez/ps3100-sim) (MIT) is an open simulation of the Korg PS-3100 polyphonic synthesizer. Each board is transcribed from the service-manual schematics into a SPICE netlist, then turned into a real-time Faust model fitted to the circuit's response and checked against ngspice, so that the fast model cannot drift from the circuit: resonators, signal generators, gate and KORG35 low-pass, BBD ensemble and the other sound and modulation boards, composed into a 48-voice instrument. The Faust models are built as a JUCE VST3/AU plugin and compiled to WebAssembly for playable pages in the browser, among them the [full panel](https://blog.xn--4qe.com/ps3100-sim/panel/).

### Punk Labs OneTrick

The OneTrick instruments of [Punk Labs](https://punklabs.com) are built on Faust physical, spectral and FM models; two of them were also brought to the Ableton Move (see [Ableton Move via Schwung](#ableton-move-via-schwung)).

#### [OneTrick B-BOI](https://punklabs.com/ot-bboi)

<div><a href="https://punklabs.com/ot-bboi"><img width="35%" class="mx-auto d-block" src="img/ot-bboi.png"></a> </div>

<span class="badge badge-success">Commercial</span> Feel the funky fresh flow of a dope drum machine straight outta the '90s. Inspired by the "World's 1st Rap Keyboard", get down with some phat record scratches, orchestra hits, vocal chops and vocoder stabs that make you wanna jump! It's even got a fly voice changer to help you rap along to the beat.

The project is using Rust and the Faust to Rust backend, and the source code [is available](https://punklabs.com/content/projects/ot-bboi/downloads/OneTrickBBOI-Source-v1.0.0.zip).

#### [OneTrick CHONK](https://punklabs.com/ot-chonk)

<div><a href="https://punklabs.com/ot-chonk"><img width="65%" class="mx-auto d-block" src="img/ot-chonk.png"></a> </div>

<span class="badge badge-success">Commercial</span> A physically modeled electric bass monosynth that produces a classic sound perfect for a wide variety of musical genres. It's powered by digital waveguide synthesis to simulate the vibrations of a string. Different play styles like muting, fingering, picking, or slap can be achieved with articulations.

The project is using Rust and the Faust to Rust backend, and the source code [is available](https://punklabs.com/content/projects/ot-chonk/downloads/OneTrickCHONK-Source-v1.0.0.zip).

#### [OneTrick CRYPTID](https://punklabs.com/ot-cryptid)

<div><a href="https://punklabs.com/ot-cryptid"><img width="45%" class="mx-auto d-block" src="img/OneTrick.png"></a> </div>

<span class="badge badge-success">Commercial</span> Whispers of a dreaded drum machine with the cold clanging heart of a DX7 in the fearsome frame of a TR-808 echo in dusty backrooms of backstreet recording studios. A contraption conjured under cover of darkness in the heinous pursuit of chart topping tracks, known only as the DX-808.

It's time to bring the beast out of the shadows! Allow us to present the world's most accurate recreation of an FM drum synth skeptics say never actually existed. Using a DX7 emulator of our own design, we forged each facet of the CRYPTID, reconstructing its wretched inner-workings. From the "Log Drum" Toms to the "Wood Block" Cowbell. Blow that Samba Whistle and hit the Gong! Do you want to believe?

The project is using Rust and the Faust to Rust backend, and the source code [is available](https://punklabs.com/content/projects/ot-cryptid/downloads/OneTrick-CRYPTID-1.0.0-Source.zip).

#### [OneTrick KEYS](https://punklabs.com/ot-keys)

<div><a href="https://punklabs.com/ot-keys"><img width="50%" class="mx-auto d-block" src="img/ot-keys.png"></a> </div>

<span class="badge badge-success">Commercial</span> A physically modeled piano synth with a chill lo-fi sound. It uses a vintage algorithm developed at Stanford in 1995 called "Commuted Piano Synthesis", and runs that through studio reverb, vinyl or tape noise, flutter, bitcrushing, and saturation.

The project is using Rust and the Faust to Rust backend, and the source code [is available](https://punklabs.com/content/projects/ot-keys/downloads/OneTrickKEYS-Source-v1.0.0.zip).

#### [OneTrick SIMIAN](https://punklabs.com/ot-simian)

<div><a href="https://punklabs.com/ot-simian"><img width="50%" class="mx-auto d-block" src="img/ot-simian.png"></a>  </div>

<span class="badge badge-success">Commercial</span> **Crash into the 80s** with an _open source drum synth_ inspired by **hexagonal classics** like the [Simmons SDS-V](https://en.wikipedia.org/wiki/Simmons_SDS-V). _Thumping_ **kicks**, _punchy_ **snares**, and _sizzling_ **cymbals** coalesce with its _clacky_ **claves** and _crunchy_ **claps**. Bring saccharine **synthwave** sauce to your sublime soundscapes or drop indelable _pewww pewww_ **tom toms** into your new **nu-disco**. Get the source code [containing Faust DSP](https://punklabs.com/content/projects/ot-simian/downloads/OneTrick-SIMIAN-1.1.0-Source.zip), using the Dlang backend.

#### [OneTrick URCHIN](https://punklabs.com/ot-urchin)

<div><a href="https://punklabs.com/ot-urchin"><img width="50%" class="mx-auto d-block" src="img/ot-urchin.png"></a> </div>

<span class="badge badge-success">Commercial</span> A hybrid drum synth that models the gritty lo-fi sound of beats from vintage records without sampling. It takes spectral and physically modeled drums, running them through simulated studio reverb, a vinyl or tape player, and finally a digital sampler. The result is a fat and saturated drum machine that creates a vibe of sampling with the control of a synthesizer.

The project is using Rust and the Faust to Rust backend, and the source code [is available](https://punklabs.com/content/projects/ot-urchin/downloads/OneTrickURCHIN-Source-v1.0.0.zip).

### [sfizz](https://sfz.tools/sfizz/)

<div><a href="https://github.com/sfztools/sfizz"><img width="55%" class="mx-auto d-block" src="img/sfizz.png"></a>  </div>

[sfizz](https://sfz.tools/sfizz/) is a sample-based musical synthesizer. It features the well-established SFZ instrument format at its core, which permits to use existing instrument libraries, or create personal instruments with ease. Not only is sfizz ready-to-use as an instrument plugin of its own, the library allows developers to create instruments of their own, taking advantage of the abilities of SFZ.

The sfizz project uses the SFZ parser and synth C++ library, providing AU/LV2/VST3 plugins and JACK standalone client. Some effects are [developed in Faust](https://github.com/sfztools/sfizz/tree/master/src/sfizz/effects/dsp) are well as [several filters](https://github.com/sfztools/sfizz/tree/master/src/sfizz/dsp/filters).

### [Soliste](https://www.expressivee.com/139-soliste)

<div><a href="https://www.expressivee.com/139-soliste"><img width="40%" class="mx-auto d-block" src="img/Soliste.jpg"></a> </div>

<span class="badge badge-success">Commercial</span> Physically modeled solo strings, VLN 356, the violin, VLA 419, the viola, CLO 759 the cello and DBS 1130, the double bass, designed for MPE and MIDI controllers, offering intuitive real-time control over articulation, bowing, vibrato, and dynamics. Faust is used for the physical simulation of strummed strings and modulation signals.

### [Sorcer](https://github.com/openAVproductions/openAV-Sorcer)

<div><a href="https://github.com/openAVproductions/openAV-Sorcer"><img width="35%" class="mx-auto d-block" src="img/sorcer.png" alt="The Sorcer wavetable synthesizer's interface"></a> </div>

[Sorcer](https://github.com/openAVproductions/openAV-Sorcer) by [OpenAV Productions](http://www.openavproductions.com) (GPL-3.0) is a wavetable synthesizer in LV2 format, aimed at electronic and dubstep music. Its DSP is a Faust program, `faust/main.dsp`, compiled to C++ with a custom wavetable reader; the generated code is kept in the repository, so building the plugin does not need Faust.

### [Stray_virtual-synth](https://github.com/JDCAudio/Stray_virtual-synth)

<div><a href="https://github.com/JDCAudio/Stray_virtual-synth"><img width="50%" class="mx-auto d-block" src="img/stray.png"></a>  </div>

A typical wavetable synthesizer will have a table of predetermined amplitude values which are read through at the appropriate speed relative to the frequency of the current note, resulting in an audible signal. Stray functions similarly, reading through a table of values, but the amplitude values are not predefined. Instead, these values are modulated with one of four LFO shapes. The [DSP code](https://github.com/JDCAudio/Stray_virtual-synth/blob/main/HowItWorks.md) is written in Faust.

### [superclav](https://github.com/akjmicro/superclav_code)

<div><a href="https://github.com/akjmicro/superclav_code"><img width="30%" class="mx-auto d-block" src="img/superclav.png"></a> </div>

Coded in Faust, Superclav captures the spirit of an 18th century instrument, albeit in digital form. At heart, it's based on the well-known Karplus-Strong algorithm for a plucked string sound. [Aaron Krister Johanson](https://en.wikipedia.org/wiki/Aaron_Krister_Johnson) from the [UnTwelve](https://untwelve.org) group worked hard to develop an overall natural-feeling instrument using filtering, spatialization, reverb, and EQ. Several videos of Bach pieces played on Superclav are available to listen to [here](https://www.youtube.com/@AaronKristerJohnson).

### [Tambura](https://github.com/olilarkin/Tambura)

<div><a href="https://github.com/olilarkin/Tambura"><img width="50%" class="mx-auto d-block" src="img/Tambura.png"></a>  </div>

Waveguide physical model of an Indian Tambura/Tanpura. This is a Faust patch inspired by the Indian Tambura/Tanpura - a four string drone instrument, known for its unique rich harmonic timbre.

The model uses a few tricks to produce a Tambura-like sound, and should probably be referred to as a "pseudo" physical model, because it does not attempt to accurately recreate the physics of the string-bridge interaction. It includes a range of parameters selected to allow control of the qualities of the excitation/pluck, string behavior and sympathetic resonance. It can produce some beautiful evolving drones, which can vary from very synthetic to quite natural. The model can be [tested here](https://olilarkin.github.io/Tambura/).

### [Theremotion](https://github.com/plule/theremotion)

<div><a href="https://github.com/plule/theremotion"><img width="55%" class="mx-auto d-block" src="img/theremotion.png"></a>  </div>

Theremotion is a virtual instrument inspired by the Theremin. Just like a Theremin, the position of your hand in the air controls the pitch and volume of the sound. However, you can also control much more dimensions of the sound with specific motions. With specific hand positions, you can control a low pass filter, a supersaw sound, a guitar sound and more. You can even make the instrument "stick" to a scale, making it much easier to control than a Theremin.

The hand tracking is provided by Ultraleap's [Leap Motion Controller](https://www.ultraleap.com/products/). The sound generation is created with Grame's [Faust](https://faust.grame.fr). The program is built with [Rust](https://www.rust-lang.org).

### [TRONIC](https://sampleson.com/tronic.html)

<div><a href="https://sampleson.com/tronic.html"><img width="50%" class="mx-auto d-block" src="img/tronic.jpg"></a> </div>

<span class="badge badge-success">Commercial</span> Tronic is a generative analog drum synthesizer that creates rich, hypnotic, and party-pumping beats with just one click.

Equipped with a unique Beat Generator, Tronic delivers production-ready beats that can be fine-tuned with precision.

Powered by two analog oscillators, a 16-step sequencer, half-ladder filters, and fixed semi-modular connectors to modulate sound in an easy yet deep way.

Faust was used for the VCO, VCA AND VFC dsp.

### [UNSTABLE Polyphonic Synthesizer](https://www.morphoice.com/unstable)

<div><a href="https://www.morphoice.com/unstable"><img width="60%" class="mx-auto d-block" src="img/unstable.jpg"></a> </div>

<span class="badge badge-success">Commercial</span> UNSTABLE features two synthesis layers, each offering a noise, sawtooth, and pulse wave oscillator,
with adjustable pulse width and variable speed pulse width modulation. Unlike the Yamaha CS-80, the level of each oscillator is adjustable, allowing for free mixing of the waveforms, which are closely modelled after the original. Everything is written in Faust: oscillators, filters, envelopes... in the [HISE](https://hise.dev) platform. Other plugins like [DARKSTAR](https://www.morphoice.com/plugins/darkstar), [WINGMEN](https://www.morphoice.com/plugins/wingmen), [TAPEWAV](https://www.morphoice.com/plugins/tapewow), [MQP-1A Vintage Equalizer](https://www.morphoice.com/plugins/mqp-1a), [EightySix](https://www.morphoice.com/eightysix), [EightyEight](https://www.morphoice.com/eightyeight) and [EightyTen](https://www.morphoice.com/eightyten) are also coded with Faust.

### [Vocoder App](https://github.com/Rickr922/mobile-vocoder)

<div><a href="https://github.com/Rickr922/mobile-vocoder"><img width="40%" class="mx-auto d-block" src="img/vocoderapp.png"></a>  </div>

Vocoder mobile app for Android made with Faust and its Smartkeyboard interface. This app was developed in the context of a project for the the Real Time Interaction and Performance exam (Sound and Music Computing MSc, Aalborg University, Copenhagen, 2020).

The paper A Faust-built Mobile Vocoder Instrument, included in the repo, provides more information on the algorithm, as well as the description of a case prototype.

### [weather_organ](https://github.com/myklemykle/weather_organ)

<div><a href="https://github.com/myklemykle/weather_organ"><img width="50%" class="mx-auto d-block" src="img/weather_organ.png"></a>  </div>

Weather Organ is a Faust instrument for manipulating sparse noise to imitate slowly-changing natural sound sources such as rain, wind, surf, fire, Geiger counters and volcanic activity, and to create interesting new textures of sound. It is the product of various discoveries made while using Faust to explore the definition, synthesis and experience of acoustic noise while, simultaneously using the exploration of noise as as focus for learning Faust.

### [Zen Flute](https://museelectronicinstruments.com/?page_id=210)

<div><a href="https://museelectronicinstruments.com/?page_id=210"><img width="45%" class="mx-auto d-block" src="img/zen-flute.jpg"></a> </div>

The [Guthman Musical Instrument Competition](https://guthman.gatech.edu) is one of the only competitions of its kind - an event dedicated to identifying the newest and greatest ideas in music. Every year, we invite musical inventors from around the world to share their creations and ideas about the future of music.

This year first price is Keith Bexter with the [Zen Flute](https://www.youtube.com/watch?v=f99xQcFA5ZY), which sound is produced by a physical model of flute [written in Faust](https://museelectronicinstruments.com/?page_id=210), and running on a [Teensy audio board](https://www.pjrc.com/teensy/td_libs_Audio.html).

## Applications and DAWs

Digital audio workstations, editors, players, trackers, streaming and utility applications.

### [AAW](https://github.com/wesleyLaurence/AAW)

<div><a href="https://github.com/wesleyLaurence/AAW"><img width="60%" class="mx-auto d-block" src="img/aaw.jpg" alt="The AAW window: a song's tracks and clips, a drum rack below them, and the agent panel on the right reporting the edit it has just made"></a> </div>

[AAW](https://github.com/wesleyLaurence/AAW), the Agentic Audio Workspace by [Wesley Laurence](https://github.com/wesleyLaurence) (MIT), is a DAW for the Mac, with tracks, clips, instruments, a mixer, effects and automation, that an AI agent can operate in the same project as the musician, every change being shown, heard and undoable. Users write their own effects, instruments and MIDI effects in Python, Rust or Faust, and the app draws their controls: a device's `device.dsp` is compiled by the WebAssembly backend of the Faust compiler, its controls are bound to the device's fields by name, and the engine runs it like a module built from Rust.

### [Aizana](https://github.com/OmniLightX/Aizana-DAW)

[Aizana](https://github.com/OmniLightX/Aizana-DAW) is an open-source DAW for macOS focused on mixing, made by an audio engineer with the help of AI: recording, audio and MIDI editing, comping, buses, effect sends, and VST3, Audio Unit and CLAP hosting. Its plugin generator turns Faust into CLAP plugins: effects are composed from Faust templates (compressor, delay, drive, three-band EQ, reverb), or new Faust code is written by an agent such as Claude Code or Codex through MCP, compiled with a local Faust installation, and inserted on a track.

### [BabyEars](https://github.com/josmithiii/BabyEars)

<div><a href="https://github.com/josmithiii/BabyEars"><img width="60%" class="mx-auto d-block" src="img/babyears.jpg" alt="The BabyEars main screen, with Mute and Bypass buttons and a maximum level slider"></a> </div>

[BabyEars](https://github.com/josmithiii/BabyEars) by [Julius Smith](https://ccrma.stanford.edu/~jos/) (AGPL-3.0) is a personal sound amplifier for macOS and iOS, "like pharmacy reading glasses, but for your ears". It listens through the microphone, boosts the frequency bands where hearing is weaker, compresses each band so loud sounds stay comfortable, and limits the output. The correction comes from age and sex (ISO 7029), or from an 11-band threshold measurement made in the app after a 1 kHz calibration. The app is built with JUCE 8, and its DSP is written in Faust: the filter bank, compressor, limiter and test signals. It is not a medical device.

### [Cognition](https://github.com/Cruisercc3/cognition)

<div><a href="https://github.com/Cruisercc3/cognition"><img width="40%" class="mx-auto d-block" src="img/cognition.jpg" alt="The main screen of Cognition blending from Deep Work into Acid Drift, with the list of variations and the kind of work each one is made for"></a> </div>

[Cognition](https://github.com/Cruisercc3/cognition) by [Conor Cruise](https://github.com/Cruisercc3) is a desktop app (Electron, on Windows) that plays generative music for focused work. It has ten variations on one minimal techno family and seven beatless worlds, each tuned for a kind of thinking such as reading, deep focus, short sprints or letting a problem sit. A variation builds up one element at a time and can move to a neighbour by itself. The DSP is written in Faust, compiled to WebAssembly and run in an AudioWorklet inside a hidden Electron window, and an offline renderer produces the same audio bit for bit, on which the tests of the project measure loudness, peaks and the mix.

### [DAWg](https://github.com/OliverLeenders/DAWg-public)

[DAWg](https://github.com/OliverLeenders/DAWg-public) by [Oliver Leenders](https://github.com/OliverLeenders) (AGPL-3.0-or-later) is a digital audio workstation with modular audio graphs, MIDI editing and mixing. Its Faust nodes compile and run scripts through libfaust’s LLVM backend or interpreter, including per-note polyphonic voice graphs and effects such as chorus, tremolo and delay.

### [dronmakr](https://github.com/nafeu/dronmakr)

<div><a href="https://github.com/nafeu/dronmakr"><img width="55%" class="mx-auto d-block" src="img/dronmakr.png"></a> </div>

An offline sample-generation and drum-sequencing toolkit: render drones, sweeps and washes from your own VST/AU presets or from a built-in library of over 100 Faust `.dsp` instruments and effects (oscillators, pads, bells, granular textures, reverbs, filters...), compiled at runtime through [DawDreamer](https://github.com/DBraun/DawDreamer). Also bundles a drum sequencer (beatbuildr) and a sample splitter (folysplitr). [Watch the demo](https://www.youtube.com/watch?v=BYjLCXZWaMY).

### [EQUIS](https://codeberg.org/obsoleszenz/EQUIS)

<div><a href="https://codeberg.org/obsoleszenz/EQUIS"><img width="50%" class="mx-auto d-block" src="img/LibreDJM.png"></a> </div>

EQUIS is a 4 Channel DJ Mixer built on top of JACK. It's EQ is inspired by the Playdifferently Model1 and offers per channel a highpass, lowpass and sculpt eq. The code is developed in Rust and the DSP is [written in Faust](https://codeberg.org/obsoleszenz/EQUIS/src/branch/main/crates/equis-dsp). See the [video presentation ](https://media.ccc.de/v/sonoj2023-23001-equis#t=22) at [Sonoj convention](https://sonoj.org/).

### [FieldAssist](https://github.com/ngwese/FieldAssist)

<div><a href="https://github.com/ngwese/FieldAssist"><img width="60%" class="mx-auto d-block" src="img/fieldassist.jpg" alt="FieldAssist reviewing an AmbiX recording: the W, Y, Z and X waveforms, and the monitor panel with its orientation, yaw and gain controls"></a> </div>

[FieldAssist](https://github.com/ngwese/FieldAssist) by [Greg Wuller](https://afofo.com) (MIT) is a desktop application, in development, for reviewing, editing and processing audio recorded in the field, written in Rust with a GPUI interface and a Lua scripting layer, for Linux, macOS and Windows. Its listening path is written in Faust: the `field-audio-monitor` crate has five monitor programs, for mono, stereo and mid-side recordings and for first-order Ambisonics in the AmbiX and FuMa conventions, decoded to stereo, each with input and output meters.

### [JackTrip](https://www.jacktrip.com)

<div><a href="https://www.jacktrip.com"><img width="40%" class="mx-auto d-block" src="img/jacktrip.png"></a>  </div>

[JackTrip](https://github.com/jacktrip/jacktrip) is a Linux, macOS, or Windows multi-machine audio system used for network music performance over the Internet. It supports any number of channels (as many as the computer/network can handle) of bidirectional, high quality, uncompressed audio signal streaming. Several DSP effects ([compressor](https://github.com/jacktrip/jacktrip/blob/main/faust-src/compressordsp.dsp), [freeverb](https://github.com/jacktrip/jacktrip/blob/main/faust-src/freeverbdsp.dsp), [zitarev](https://github.com/jacktrip/jacktrip/blob/main/faust-src/zitarevdsp.dsp), [limiter](https://github.com/jacktrip/jacktrip/blob/main/faust-src/limiterdsp.dsp)) are written in Faust, compiled as C++ code, and included in [project sources](https://github.com/jacktrip/jacktrip/tree/main/src).

### [Justifier](https://github.com/ninthhousestudios/justifier)

[Justifier](https://github.com/ninthhousestudios/justifier) by [Ninth House Studios](https://ninthhouse.studio/studio) (AGPL-3.0) is an application for exploring just intonation by ear. Voices are tuned to a ratio of a reference frequency, with a numerator, a denominator, an octave and a detune in cents, and layered into a drone whose parameters can all be changed while it sounds; a tuner shows the nearest just ratio of the note it hears. The interface is written in Flutter and drives a native C++ audio engine, whose sounds are Faust programs compiled to C++: one per timbre, from sine, pulse and noises to FM, a bowed string built on `physmodels.lib` and a self-playing four-string tanpura with a buzzing bridge, each with its own envelope and multimode filter, plus effects on send buses, among them a `re.zita_rev1_stereo` reverb, a chorus, a phaser, a flanger and a delay. Version 0.1.0 has builds for macOS, Linux and Windows.

### [keyer](https://github.com/recri/keyer)

[keyer](https://github.com/recri/keyer) by Roger E Critchlow Jr (GPL-3.0) is a kit for building software-defined radios with the JACK audio connection kit and Tcl/Tk, started as an iambic Morse code keyer. Its signal processing components run as JACK plugins, and a Faust architecture file, `jacktcltk`, turns Faust programs into Tcl-loadable JACK modules with a Tk interface: the kit uses it for a collection of instruments from the Faust physical modeling and STK libraries.

### [Kymatica.com](http://kymatica.com)

<div><a href="http://kymatica.com"><img width="35%" class="mx-auto d-block" src="img/kymatica.png"></a>  </div>

<span class="badge badge-success">Commercial</span> Jonatan Liljedahl at [Kymatica AB](http://kymatica.com) makes iOS music apps, electronic music, and a little bit of audio hardware. The following [iOS applications](http://kymatica.com/apps/) have DSP code developed using Faust:

- [AU3FX:Push](http://kymatica.com/apps/au3fx_push): AUv3 dynamics processor with noise gate, compressor/expander with external side-chain input, brick-wall look-ahead limiter and hard/soft clipper.

- [AU3FX:Space](http://kymatica.com/apps/au3fx_space): High quality tweakable AUv3 reverb with resonant filters. For everything between small rooms, resonators, and infinitely large spaces.

- [AU3FX:Dub](http://kymatica.com/apps/au3fx_dub): Stereo AUv3 delay effect for everything from clean digital delays to filthy dub echoes, ping-pong flangers, and broken cassette tapes.

- [AUFX:PeakQ](http://kymatica.com/apps/aufx_peakq): A versatile 4-band parametric stereo equalizer for everything between subtle frequency enhancements and agressive boosting/cutting or special resonator effects.

### [masterblaster-rs](https://github.com/evanlh/masterblaster-rs)

[masterblaster-rs](https://github.com/evanlh/masterblaster-rs) by [Evan Lawrence-Hurt](https://evanlh.com) is a tracker and DAW engine in Rust that plays, renders and edits MOD files and the BMX songs of the Buzz tracker, with a GUI and a command-line player. Buzz songs are built from machines, and some of them are reimplemented in Faust (the Jeskola Filter 2, Reverb 2 and Freeverb, and a wah): with the default `faust` feature they are compiled at load time by libfaust, so these machines process the sound instead of passing it through.

### [Motion Vox](https://motionvox.app/)

<div><a href="https://motionvox.app/"><img width="35%" class="mx-auto d-block" src="img/motionvox.png"></a>  </div>

<span class="badge badge-success">Commercial</span> A mobile music creation and performance workstation with a built-in motion-based controller, sequencer and synthesis engine. The controller unites XY pad, accelerometer and gyroscope events with complex data ﬁltering engine. Performance process consists of touching the active area on the screen with the index finger and moving the cursor while moving the device in space. Smartphone position in space and finger movement on a screen affect various parameters of sound or generate realtime MIDI output. The app was inspired by the SmartFaust project of GRAME. The audio engine of the app is made with Faust.

### [Neural Master Pro](https://github.com/Prophetic-Helgy/neural-master-pro)

<div><a href="https://github.com/Prophetic-Helgy/neural-master-pro"><img width="60%" class="mx-auto d-block" src="img/neural-master-pro.jpg" alt="The Pro mixer of Neural Master Pro: the processing chain on the left, the ten-band graphic equalizer and the effect sliders in the middle, the track metadata and export settings on the right"></a> </div>

[Neural Master Pro](https://github.com/Prophetic-Helgy/neural-master-pro) by Oleg Abezov (source available, free for personal use) is a Windows application that masters music offline, AI-generated or not: one-click loudness and true-peak presets for the streaming platforms, BS.1770-4 metering, A/B comparison, batch processing, stem audition, vocal alignment and export to WAV, MP3, FLAC and AAC. Its realtime Pro mixer is a Faust program, `mastering.dsp`, with gain, shelving filters, a ten-band graphic equalizer, a compressor, a limiter, saturation, an exciter, a Haas effect and stereo width, compiled in the application by the WebAssembly Faust compiler of faustwasm.

### [playr](https://github.com/shakfu/playr)

<div><a href="https://github.com/shakfu/playr"><img width="50%" class="mx-auto d-block" src="img/playr.jpg" alt="The playr terminal app: an album in the library, the track playing, and its position, loudness and volume"></a> </div>

[playr](https://github.com/shakfu/playr) by Shakeeb Alireza, author of [ssp](#ssp) (MIT), is a local music player for active listeners, as a terminal app, a desktop window and a server driven from a web page or OSC, with a library, a sampler that slices tracks into kits for hardware samplers, a four-voice tape looper and two DJ decks. The delay and reverb that the looper and the decks send to are Faust programs compiled to Rust: a tape delay, a ping-pong delay, and the zita, plate and jp reverb models, the last after Julian Parker's jpverb.

### [pMix](https://github.com/olilarkin/pMix2)

<a href="https://github.com/olilarkin/pMix2"><img width="60%" class="mx-auto d-block" src="img/pmix.jpg"></a>

pMix (short for preset mixer) is a sound design, composition and performance tool that facilitates the control of multiple parameters using an intuitive graphical interface. It includes a graphical patcher for creating a network of audio synthesis or processing nodes. A node could be a VST2, VST3, AU or LADSPA plug-in or it could a JIT compiled Faust script. Faust is a first class citizen in pMix and an integrated code editor and SVG display makes it a nice environment for Faust development.

### [PureTones](https://puretones.sadharani.com)

<a href="https://puretones.sadharani.com"><img width="50%" class="mx-auto d-block" src="img/puretones.png"></a>

[PureTones](https://puretones.sadharani.com) PureTones is a family of software tools for Indian Classical music. They are built based on an in-depth study and exploration of Indian Classical music to understand the role of harmonics, microtones and consonance in Indian Ragas and musical scales:

- [PureTones Drone (using first tab)](https://puretones.sadharani.com/app/), is a digital Tanpura with controls for fine tuning the strings and adjusting their harmonic envelope.
- [PureTones Musical Scale (using second tab)](https://puretones.sadharani.com/app/) is a digital 12 note keyboard with controls for fine tuning each key to be consonant with an accompanying drone track.
- [PureTones Sequencer (using third tab)](https://puretones.sadharani.com/app/) is a sequencer which enables composition of melodies and musical works in Indian Classical music using notes from a fine tuned musical scale.

The [Ragatronics project](https://ragatronics.sadharani.com) combines Ragas from Indian Classical music with elements from Rock, Jazz and Electronic music.

All applications [have been developed](https://github.com/aravind-sadharani/puretones-music-room) using Faust and WebAudio tools.

### [Radium](http://users.notam02.no/~kjetism/radium/)

<a href="http://users.notam02.no/~kjetism/radium/"><img class="mx-auto d-block" src="img/radium.jpg"></a>

Radium is a music editor with a new type of interface. It includes a Faust audio DSP development environment.

- Compared to the normal sequencer interface editing is quicker and more musical data fits on the screen.
- Compared to trackers, note positions and effects are edited graphically, which should be quicker, provide more vertical space and give a better musically overview. (Everything can also be edited by text, like in a normal tracker)
- Radium can also be used as a normal multitracker to mix and record audio.

### [ShallowGroove](https://github.com/zmk5566/shallowgroove)

<div><a href="https://github.com/zmk5566/shallowgroove"><img width="60%" class="mx-auto d-block" src="img/shallowgroove.jpg" alt="ShallowGroove playing Korobeiniki: the arrangement, the mixer, the device chain and the piano roll, with the HexBlocks panel and the sound assistant on the right"></a> </div>

[ShallowGroove](https://github.com/zmk5566/shallowgroove) by [Zhengyang Kenny Ma](https://zmk5566.github.io/) (MIT, [source](https://github.com/zmk5566/shallowgroove)) is a DAW for macOS and Windows built on the idea that everything is a plugin, the DAW included. It records and edits MIDI in a piano roll, launches clips and scenes in a session view, arranges them on a timeline, and can be played from HexBlocks, the author's hexagonal hardware modules of knobs, buttons and sensors; an optional DeepSeek assistant edits notes, arranges clips and helps write patches. Its instruments and effects are Faust programs (the voices of the _Daisy Bell_ and _Korobeiniki_ examples, and a chorus, compressor, delay, EQ, filter, reverb and saturator), compiled with faustwasm: a device's DSP panel opens its Faust source for editing, and the change is heard in the mix, with its waveform, spectrum and spectrogram.

### [signals-dawapi](https://github.com/casuconsulto/signals-dawapi)

[signals-dawapi](https://github.com/casuconsulto/signals-dawapi) by [casuconsulto](https://github.com/casuconsulto) is a deterministic audio engine in Rust: the core of a DAW exposed as an API and a command line rather than a GUI. It models a song project (tracks, patterns, tempo, placement) in JSON, renders it to WAV, and gives the same output sample for sample from the same inputs; a local web UI with AudioWorklet playback and a terminal UI sit on top. Its instruments and effects are written in Faust: the sources are compiled to WebAssembly by the [faustwasm](https://github.com/grame-cncm/faustwasm) `faust2wasm` script, cached by the hash of their source, and run in a `wasmi` host inside the engine. Seven demo programs (bass, drums, lead, pad, drive, gain, low-pass) play a demo song.

### [Sonobus](https://sonobus.net)

<div><a href="https://sonobus.net"><img width="50%" class="mx-auto d-block" src="img/sonobus.png"></a>  </div>

SonoBus is an easy to use application for streaming high-quality, low-latency peer-to-peer audio between devices over the internet or a local network. Several DSP effects ([Compressor](https://github.com/sonosaurus/sonobus/blob/main/Source/faustCompressor.h), [Expander](https://github.com/sonosaurus/sonobus/blob/main/Source/faustExpander.h), [Limiter](https://github.com/sonosaurus/sonobus/blob/main/Source/faustLimiter.h), [ParametricEQ](https://github.com/sonosaurus/sonobus/blob/main/Source/faustParametricEQ.h), [Reverb](https://github.com/sonosaurus/sonobus/blob/main/Source/zitaRev.h)) have been [written in Faust](https://github.com/sonosaurus/sonobus/tree/main/scripts), compiled as C++ code, and included in the [JUCE project](https://github.com/sonosaurus/sonobus).

### [Soundjack](https://www.soundjack.eu)

<a href="https://www.soundjack.eu"><img width="50%" class="mx-auto d-block" src="img/soundjack.png"></a>

The Soundjack realtime communication application is extended by a server cloud to handle up to 60 musicians of an orchestra, developed with the Faust programming language. Each musician is connected to a Soundjack UDP client. An individual stereo mix of the multiple audio streams originating from the multiple Soundjack clients has to be provided to each listening musician. An extended presentation of the system can be found in this [IFC 2018 paper](http://www.ifc18.uni-mainz.de/papers/kuhr.pdf).

### [Sputter Music Sequencer](https://casualcomputing.info/sputter/)

<div><a href="https://casualcomputing.info/sputter/"><img width="50%" class="mx-auto d-block" src="img/sputter.png"></a> </div>

<span class="badge badge-success">Commercial</span> [Sputter](https://play.google.com/store/apps/details?id=info.casualcomputing.sputter) is an easy to use but capable mobile music making app. It has a mobile friendly user interface and does not require previous knowledge of music to create great tracks. Sputter is proudly built using a number of open source technologies, including Pure Data and Faust for the audio engine, and LibGDX for the graphics and user interface.

### [studiox-switcher](https://github.com/Frando/studiox-switcher)

<a href="https://github.com/Frando/studiox-switcher"><img width="22%" class="mx-auto d-block" src="img/studiox-switcher.png"></a>

Studiox-switcher is an input switcher and silence detector for JACK. It can switch between 3 stereo inputs, a fallback channel is activated if the active input is below a volume threshold for some amount of seconds, and channels may be switched via OSC and HTTP. The core DSP engine is done via Faust for switching, silence detection and level metering.

### [Suhina](https://suhina.org)

<div><a href="https://suhina.org"><img width="80%" class="mx-auto d-block" src="img/suhina.jpg" alt="The Suhina launcher, with its browser, MIDI, guitar and audio tracks, return tracks and mixer"></a> </div>

[Suhina](https://suhina.org) by the [Suhina developers](https://github.com/suhina-daw) (GPL-3.0, [source](https://github.com/suhina-daw/suhina-daw)) is an open-source clip-launching DAW written in Rust for Windows, macOS and Linux, with a launcher and an arrangement timeline, built-in instruments and effects, sandboxed CLAP, VST3 and VST2 hosting, and an MCP interface for AI agents. Instruments and effects can be written in Faust: a `.dsp` file dropped on a track or added from File › Add Faust device… becomes a device, compiled by faust-rs with its Cranelift JIT in the out-of-process plugin host. The Faust controls become the device's parameters and panel, with automation; a program that declares `role "instrument"` plays the track's notes with up to 32 voices, velocity and per-note MPE expression. The source opens in an editor inside the app, and a subset of the Faust libraries ships with it.

### [ToneScope](https://github.com/siddsan7/ToneScope)

[ToneScope](https://github.com/siddsan7/ToneScope) by [Siddharth Sanjay](https://github.com/siddsan7) is a Windows guitar-effects workbench for comparing renders, inspecting gain reduction and auditioning RMS-matched passages. Its C++ audio engine hosts Faust-generated processing. The Faust stereo RMS compressor handles detection, attack and release, and gain application, and the project also includes Faust implementations of drive and EQ components.

### [tubeAmp Designer](https://github.com/olegkapitonov/tubeAmp-Designer)

<div><a href="https://github.com/olegkapitonov/tubeAmp-Designer"><img width="50%" class="mx-auto d-block" src="img/tAD.jpg"></a>  </div>

tubeAmp Designer by [Oleg Kapitonov](https://kpp-tubeamp.com) (GPL-3.0-or-later) is a standalone JACK guitar processor for Linux, with an experimental Windows version, that creates and edits the `.tapf` profiles of the tubeAmp plugin of the [Kapitonov Plugins Pack](#kapitonov-plugins-pack): by hand, by passing a test signal through a real amplifier, or by matching a reference recording with its automatic equalizer; it also has a convolver and a deconvolver for impulse responses. Its amplifier model is the Faust program `FAUST/kpp_tubeamp.dsp`, a tube preamp, a three-band tonestack and a push-pull power amp with voltage sag, whose parameters come from the profile through `fvariable`; the convolvers run outside Faust.

### [Typebeat](https://github.com/kofigumbs/typebeat)

<div><a href="https://github.com/kofigumbs/typebeat"><img width="50%" class="mx-auto d-block" src="img/typebeat.png"></a>  </div>

Typebeat is a virtual groovebox that’s entirely keyboard-operated. Typebeat draws inspiration from two computing environments. Effects are developped in Faust then generated as [Rust modules](https://github.com/kofigumbs/typebeat/tree/main/src/effects).

### [VultureTracker](https://github.com/shadohT1/VultureTracker)

<div><a href="https://github.com/shadohT1/VultureTracker"><img width="60%" class="mx-auto d-block" src="img/vulturetracker.jpg" alt="The VultureTracker pattern view: drum, bass, arpeggio and pad channels, with the tabs of the other views, among them FAUST, at the top"></a> </div>

[VultureTracker](https://github.com/shadohT1/VultureTracker) (MIT) is a music tracker for Windows with pattern, score and tablature views, whose songs are readable YAML files compiled to Impulse Tracker modules and played through libopenmpt; an optional agent panel works on the open song. Its sounds can be generated in Faust: the compiler, as the faustwasm package, is fetched on demand, a FAUST tab plays the code live, and `faust:` sample recipes render notes offline into samples, with examples of an acid bass, kick, marimba, nylon guitar, organ, pluck and OPL2-style voice.

### [Zrythm](https://github.com/zrythm/zrythm)

<div><a href="https://github.com/zrythm/zrythm"><img width="60%" class="mx-auto d-block" src="img/zrythm.png"></a>  </div>

Zrythm is a digital audio workstation designed to be featureful and easy to use. It offers streamlined editing workflows with flexible tools, limitless automation capabilities, powerful mixing features, chord assistance and support for various plugin and file formats. Its built-in plugins are [Faust programs](https://github.com/zrythm/zrythm/tree/master/data/plugins): a compressor, a distortion, a flanger, a gate, filters, a parametric equalizer, a limiter, a phaser, a delay, a wah, the zita_rev1 reverb and a small synthesizer. They are compiled to [C++](https://github.com/zrythm/zrythm/tree/master/data/plugins/generated-cpp) with an architecture file of Zrythm and linked into the application.

## Web and WebAssembly

Applications and libraries that run Faust in the browser, mostly through faustwasm.

### [Acidwerk](https://tristanwhitehill.com/acidwerk)

<div><a href="https://tristanwhitehill.com/acidwerk"><img width="50%" class="mx-auto d-block" src="img/acidwerk.png"></a> </div>

Acidwerk is an open source generative acid techno generator that lives in the web. Features randomized patterns, polyrhythmic meters, and generative drum breaks. It is powered by Faust and P5js and the code can be found [here](https://github.com/stanybebe/acidwerk).

### [Arcturus](https://arcturus.lef.fyi/)

<div><a href="https://arcturus.lef.fyi/"><img width="55%" class="mx-auto d-block" src="img/arcturus.jpg" alt="Arcturus synthesizer in the browser with a wavetable display, oscillator knobs for wave, octave, tune, pulse width and sync, and page and preset buttons"></a> </div>

[Arcturus](https://arcturus.lef.fyi/) by [Lef Filippakis](https://github.com/Lef-F) (MIT, [source](https://github.com/Lef-F/arcturus)) is a virtual analog synthesizer in the browser designed around Arturia hardware: the 16 encoders of a BeatStep set the synthesis parameters and its 16 pads select modules and programs, while a KeyStep or any MIDI keyboard plays the notes. It can also be played with the computer keyboard and the mouse alone. Inspired by the Prophet-5, Juno-106, JP-8000, Oberheim SEM and Buchla 208, its synthesizer and its effects are two Faust programs, compiled to WebAssembly and run in an AudioWorklet with 8-voice polyphony, with Web MIDI for the hardware and a soft takeover when programs are switched.

### [Constellation](https://ndray904.github.io/Constellation/)

<div><a href="https://ndray904.github.io/Constellation/"><img width="55%" class="mx-auto d-block" src="img/constellation.jpg" alt="Constellation in the browser: the MASTER panel with volume, filter model and presets, above the PULSAR ribbon synth with VCO, LFO, VCF, envelope and chorus sections"></a> </div>

[Constellation](https://ndray904.github.io/Constellation/) by [ndray904](https://github.com/ndray904) (MIT, [source](https://github.com/ndray904/Constellation)) is a page of three browser synthesizers modelled from the schematics that KORG published for its monotron ribbon synths: Pulsar from the monotron, Binary from the monotron DUO and Singularity from the monotron DELAY, which can be patched into one another, plus Nebula, a unit of fourteen Airwindows reverbs compiled from their C++. Each synthesizer is one Faust file, with a shared library for the circuits the schematics have in common, and every constant cites its schematic part or is marked as an estimate. The filter is the Korg 35 of `ve.korg35LPF` with a diode limiter in its resonance loop, and Moog ladder, Moog half ladder, Oberheim SEM and diode ladder filters can be chosen instead: the build compiles each synth once per filter with `faust2wasm-ts`, and the AudioWorklet crossfades between them. Offline tests check the tuning, the ribbon range, the echo times and self-oscillation.

### [Corrente](https://corrente.cloud)

<div><a href="https://github.com/alden12/corrente"><img width="50%" class="mx-auto d-block" src="img/corrente.png" alt="Corrente in a desktop browser: the patch browser, a piano roll with an on-screen keyboard, a synthesizer's controls and the arrangement timeline"></a> </div>

[Corrente](https://corrente.cloud) ([repository](https://github.com/alden12/corrente), AGPL-3.0) is an open-source music studio that runs in the browser, on a desktop, a tablet or a phone, by Alden Laslett. It has an arrangement timeline, a piano roll and a drum roll, recording from the computer keyboard, a MIDI controller, on-screen pads or a microphone, live collaboration between devices and people, and a local MCP server through which AI agents edit a project the same way a user does. Its instruments and effects are also available as a VST3 plugin, in beta.

Its audio engine is built from 36 small Faust blocks: oscillators, noise, envelopes, LFOs, biquad, state-variable and Moog ladder filters, waveshaper, bitcrusher, chorus, compressor, Zita-Rev1 reverb, mixing and arithmetic blocks, each declaring its ports in Faust metadata. The project builds the Faust compiler with only its Rust backend, compiles every block to Rust, and a Rust router runs them following the plan of each device, an instrument or effect described as data: a graph of blocks with the controls it exposes, which an AI agent can also write. The engine runs as WebAssembly in an AudioWorklet in the browser, and natively in the plugin. A credits file listing the authors and licenses of the Faust library functions each block uses is generated at build time.

### [μcor (ucor)](https://ucor.net)

<div><a href="https://ucor.net/blog/bench-5-faust-wavefolder/"><img width="60%" class="mx-auto d-block" src="img/ucor.jpg" alt="A μcor rack with the Wave Folder module built from a Faust block, its scope showing a folded saw, next to the First Voice synth and the Audio Output module, patched with cables"></a> </div>

<span class="badge badge-success">Commercial</span> [μcor](https://ucor.net) by James Brine (Perth, Western Australia) is a modular synthesizer, guitar effects rig and multiplayer DAW that runs in the browser: more than 1,600 modules, neural amp heads, a multitrack recorder, live collaboration and a playable 3D studio view, built on the Web Audio API, AudioWorklet and WebAssembly. Four of its modules are written in Faust and compiled to WebAssembly, from the Faust libraries: Djembe (`pm.djembe`), Freeverb, Phaser and Zita Reverb, their `.dsp` sources published on its [open-source licences](https://ucor.net/licenses.html) page. Its Module Builder also has a Faust block, in which users write their own DSP in Faust: libfaust compiled to WebAssembly by [faustwasm](https://github.com/grame-cncm/faustwasm) compiles it in the browser, the compiled module runs in the audio thread, and the program's first eight controls become pins that knobs, CV and cables can drive. A [blog post](https://ucor.net/blog/bench-5-faust-wavefolder/) builds a wavefolder module this way from six lines of Faust.

### [faustdaw](https://orlarey.github.io/faustdaw/)

<div><a href="https://orlarey.github.io/faustdaw/"><img width="60%" class="mx-auto d-block" src="img/faustdaw.jpg" alt="An empty faustdaw session: eight tracks, each with an FX button, volume and pan"></a> </div>

[faustdaw](https://github.com/orlarey/faustdaw) by Yann Orlarey at [GRAME](https://www.grame.fr) is a DAW in the browser, under development, built on a formal domain model: eight audio tracks whose clips can be split, merged, crossfaded and duplicated, volume, pan, mute and solo per track, undo and redo, sessions saved as ZIP archives and a WAV mixdown. Each track has a chain of Faust effects: a `.dsp` file dropped on it is compiled in the page by faustwasm and shown with its parameter controls.

### [fourtrack.fm](https://fourtrack.fm)

<div><a href="https://fourtrack.fm"><img width="60%" class="mx-auto d-block" src="img/fourtrack.png"></a> </div>

<span class="badge badge-success">Commercial</span> fourtrack.fm is the newest web-based DAW on the block, focusing on lyrics-driven songwriting and arrangement.
at its heart is a four track looper with support for mic, line in, virtual synth, and virtual drum machines, plus a handful of effects.

Faust was instrumental in prototyping the virtual instruments and effects, including the 8 voice polysynth, the 8 voice FM drum machine, the tape delay, chorus, and amp sim.

Faust IDE generated WASM audio worklets which were integrated into the React frontend. Here is [our intro video.](https://www.youtube.com/watch?v=kHc_u2o9FAE)

### François Pachet

François Pachet's interactive music systems, brought to the browser.

#### [MusicSpace](https://fpachet.github.io/musicspace/)

<div><a href="https://fpachet.github.io/musicspace/"><img width="50%" class="mx-auto d-block" src="img/musicspace.png" alt="A MusicSpace patch: sources mapped to sound parameters around a listener, linked by sum, ratio, limit and distance constraints"></a> </div>

[MusicSpace](https://github.com/fpachet/musicspace) (MIT) brings back to life, in the browser, a system first developed at Sony CSL in Java and the subject of Olivier Delerue's PhD: an interface that combines constraint propagation with spatialization and parameter control. Sources, listeners, movers, trajectories and constraints are 2D objects on a canvas, and moving one propagates through the constraint graph in real time; the positions of the sources can drive audio files, MIDI ostinatos or sound parameters. Its [Orbit / Faust demos](https://fpachet.github.io/musicspace/examples/orbit-musicspace/) couple the controls of Yann Orlarey's Faust Orbit UI through the MusicSpace engine to play Faust instruments compiled to WebAssembly, with linked controls, springs and a constellation of nineteen constraints, and a three-body gravity patch drives three Faust voices, height setting the pitch, horizontal position the pan, and distance the brightness and loudness.

#### [Web Continuator](https://github.com/fpachet/continuator_front)

[Web Continuator](https://github.com/fpachet/continuator_front) brings his Continuator to the browser: a phrase played on a MIDI keyboard is sent to the Python Continuator engine, which answers with a continuation in the player's style, played back at once. Its instruments are Faust programs compiled in the page with faustwasm, such as the 24-voice polyphonic Continuator Clavier, and a template for other polyphonic instruments.

### [Fretwork](https://fretwork.eu)

<div><a href="https://fretwork.eu"><img width="60%" class="mx-auto d-block" src="img/fretwork.jpg" alt="The Fretwork rack in the browser: audio source and player on the left, the NAM A2 neural amplifier with its model browser in the middle and the cabinet impulse response on the right"></a> </div>

[Fretwork](https://fretwork.eu) by [Guillaume Besse](https://github.com/guillaumebesse) and Michel Buffa, one of the authors of [Web Audio Modules](#web-audio-modules) ([source](https://github.com/WebGuitarMBGB/NAM_A2_WAM)), is a guitar and bass rack that runs in the browser. It plays Neural Amp Modeler (NAM A2) amp captures and cabinet simulations through a chain of Web Audio Modules pedals, with backing tracks to play along with, and a studio for multitrack recording, undo and redo, processed mix export and instrument separation. 28 of the 35 plugins of its rack are Faust programs: fuzzes, overdrives and distortions (BigMuff, Kpp fuzz, KPP distorder, TS9, OverdriveRix, Temper, OwlDirty), the TubeLab, ShredLab, OscTube and VintageAmp60s amps, a Guitarix compressor, the DeathGate noise gate, wahs, phasers, a chorus, a thru-zero flanger, an octaver, pitch and frequency shifters, delays, a stereo enhancer and the greyhole, kbverb and OwlShimmer reverbs. Each `.dsp` file is compiled to WebAssembly and loaded as a Web Audio Module with faustwasm, with faust-ui for the generic panels.

### [Garsæ](https://garsae.ranonis.lt/)

<div><a href="https://garsae.ranonis.lt/"><img width="60%" class="mx-auto d-block" src="img/garsae.jpg" alt="Garsæ on desktop: instrument tiles for pads, bass, drums and textures, a few of them switched on with their level sliders, and the player controls in the sidebar"></a> </div>

[Garsæ](https://garsae.ranonis.lt/) by [Pijus Ranonis](https://github.com/PijusRan) ([source](https://github.com/PijusRan/garsae)) is endless generative focus music in the browser: 38 instrument tiles are switched on and mixed, and everything is synthesized live, so that nothing repeats. One slider sets how far the music drifts, tempo and key can be set, a whole mix lives in a share link, and the app can be installed and run offline. A set of tiles plays on Faust voices, compiled to WebAssembly and run in an AudioWorklet: physical models of a tape flute, a string ensemble, a choir of FOF formant voices, a felt piano, glass bells, and plucked, muted and 808 basses, and drum kits made of modal membranes and bars, wired snares, a shaker and models of the TR-808 and TR-909 circuits. The repository states that its code was written by AI, under human design and direction.

### [KandiskyScore](http://blanchemain.info/Documents/Programmation/index.php?page=kandiskyScore)

<div><a href="http://blanchemain.info/Documents/Programmation/index.php?page=kandiskyScore"><img width="50%" class="mx-auto d-block" src="img/kandiskyscore.png"></a> </div>

KandiskyScore is a graphical editor for the analysis and creation of electroacoustic/acousmatic music. It is an html/javascript application. It works perfectly with Firefox, Chrome and Opera and therefore on all Windows, OSX, Linux and other PCs.

It uses the WebAudio API for sound generation and the [Faust language](http://blanchemain.info/Documents/Programmation/index.php?page=kandiskyScore#greffons) of the GRAME for plugins. It also allows you to export a graphic score in SVG format that you can eventually modify with a vector graphics software like Inkscape or LibreOffice-draw.

### [Karpsichord](https://github.com/spaskalev/karpsichord/)

<div><a href="https://github.com/spaskalev/karpsichord/"><img width="80%" class="mx-auto d-block" src="img/karpsichord.png"></a>  </div>

A virtual harpsichord based on Karplus-Strong string synthesis, implemented [in Faust](https://github.com/spaskalev/karpsichord/blob/main/karpsichord.dsp) and once [running in the Web](http://web.archive.org/web/20220601104831/https://spaskalev.com/Karpsichord/) (archived copy).

### [live-mix](https://kieranklaassen.github.io/kkfonie-studio/)

<div><a href="https://kieranklaassen.github.io/kkfonie-studio/"><img width="60%" class="mx-auto d-block" src="img/live-mix.jpg" alt="Ten live-mix effects drawn as pedals with their knobs and displays: Shimmer, Tape Echo, Underwater, Seasons, Constellation, Prism, Rotary, Fog, Howl and Octaves"></a> </div>

[live-mix](https://kieranklaassen.github.io/kkfonie-studio/) by [Kieran Klaassen](http://www.kieranklaassen.com) (MIT, [source](https://github.com/kieranklaassen/kkfonie-studio)) is a mixing engine for the browser, a TypeScript library on Web Audio and AudioWorklet: tracks, groups, sends and returns feed a master with a limiter and LUFS meters, a transport schedules clips, automation lanes and modulators move any parameter, and every capability is a tool that an AI agent can call. Its devices can be native Web Audio nodes, WAM 2.0 plugins, or WebAssembly modules built from C++ or Faust behind one flat C interface in an AudioWorklet; among its stock devices, the hall reverb and the FET limiter are Faust programs compiled to C++ and then to WebAssembly.

### [Melofably](https://github.com/AboubakarArisar/Melofably)

[Melofably](https://github.com/AboubakarArisar/Melofably) by [Abou Bakar](https://aboubakarisar.tech) ([source](https://github.com/AboubakarArisar/Melofably)) is a browser studio for designing and playing physically modeled instruments: a plucked string whose pitch follows from its length, tension and density, struck metal bars, thin-walled glass vessels, and wooden bars over tube resonators, each played from the keyboard with sliders for the physical dimensions and for brightness, attack and body resonance. Each instrument is a Faust program (`string.dsp`, a digital waveguide; `bar.dsp`, `glass.dsp` and `wood.dsp`, modal models from beam and shell theory) compiled to WebAssembly and run in an AudioWorklet under a React interface. The repository documents every model and its approximations, and an experimental engine of coupled parts (strings, bars, a soundboard) is being built beside them.

### [modalsynth](https://modalsynth.mofei.me/)

<div><a href="https://modalsynth.mofei.me/"><img width="60%" class="mx-auto d-block" src="img/modalsynth.jpg" alt="The modalsynth material editor: the parameters of a steel plate and of a mallet on each side, the contact simulation and the cross-damping in the middle"></a> </div>

[modalsynth](https://modalsynth.mofei.me/) by [Mofei Li](https://github.com/MofeiL1) ([source](https://github.com/MofeiL1/modalsynth)) is a browser playground for the parametric modal resonator of SoundEngineVR, the author's sound engine for virtual reality: seven material parameters are tweaked in real time, a pair of resonator banks coupled by cross-damping is auditioned, and presets are saved in the browser. The resonator is a single Faust program of about 300 lines, `modal-resonator.dsp`, compiled to WebAssembly for this page and to native libraries for Windows, macOS and Android for the Unity and Quest 3 version, so the web and VR demos play the same algorithm.

### [musicality.computer](https://musicality.computer)

<div><a href="https://musicality.computer/sitar/string"><img width="60%" class="mx-auto d-block" src="img/musicality-computer.jpg" alt="The sitar string page of musicality.computer: presets, spectrogram and waveform of the sounding strings on the left, the points of the string over the curved bridge on the right"></a> </div>

[musicality.computer](https://musicality.computer) by [Paul M. Christian](https://github.com/meta-meta) ([source](https://github.com/meta-meta/musicality.computer)) is a web application for music theory and practice: ear training, chords, exercises for the Lumatone keyboard, spiral spectrograms. Two of its pages are Faust instruments that run in an AudioWorklet with faustwasm. The [sitar string](https://musicality.computer/sitar/string) (MIT, [source](https://github.com/meta-meta/sitar-string), also a package of its own) is a physical model after a 2012 paper by S. Siddiq: a waveguide with a cascade of allpass filters for dispersion, and a finite-difference segment over the flat bridge, whose contacts make the buzz of the sitar, for up to 20 strings on a shared body. The [theremin voice](https://musicality.computer/theremin/voice) shows, stage by stage, the Faust voice in development for the author's [mixed reality theremin](#the-theremin-reborn-in-mixed-reality).

### [NyxMix](https://github.com/Open-Cosmic-Software/nyxmix)

<div><a href="https://github.com/Open-Cosmic-Software/nyxmix"><img width="60%" class="mx-auto d-block" src="img/nyxmix.jpg" alt="A NyxMix podcast session with host and music tracks, the mixer open and an agent's suggestion to accept or reject"></a> </div>

[NyxMix](https://github.com/Open-Cosmic-Software/nyxmix) by [Open Cosmic Software](https://github.com/Open-Cosmic-Software) (MIT) is a multitrack audio editor in the browser, for people and AI agents together, started with `npx nyxmix`: editing, mixing with buses, sends and automation, restoration and a spectral editor, transcript-based editing of speech, loudness mastering and podcast delivery checks. An agent does everything the interface does, through an MCP server or a REST API, and each of its edits is labelled with its author, can be undone, or waits as a proposal that the user previews and accepts or rejects. The same audio graph plays in the browser's `AudioContext` and renders on the server in an `OfflineAudioContext`, so that what is heard is what is exported. Faust programs are one kind of its plugins: `POST /api/plugins/faust` compiles a `.dsp` with faustwasm and the Faust libraries, in a worker thread with a time limit, wraps the WebAssembly module in a self-contained AudioWorklet whose parameters come from the program's sliders, buttons and checkboxes, and installs it as a track effect that sounds the same in preview and export. A compressor, a stereo phaser and the `re.zita_rev1_stereo` reverb are given as examples.

### [OpenMelodies SongMaker](https://openmelodies.ca/songmaker)

<div><a href="https://openmelodies.ca/songmaker"><img width="60%" class="mx-auto d-block" src="img/openmelodies-songmaker.jpg" alt="The Faust Code Editor of SongMaker over the studio, with the default Faust synth: freq, gain and gate sliders, attack and release controls, an en.asr envelope and an os.sawtooth oscillator"></a> </div>

[SongMaker](https://openmelodies.ca/songmaker) by [Alex Wang](https://openmelodies.ca/about) is the free web DAW of [OpenMelodies](https://openmelodies.ca), a browser music suite: piano roll, clip arranger, session view, score view, mixer with automation and more than 50 effects, soundfont, FM, wavetable and sampler instruments, and jam rooms where several people edit the same song live. Faust is built in as an instrument engine and as a track effect: the user writes a Faust program in the code editor, and SongMaker compiles it in the browser with faustwasm, as a polyphonic instrument driven by MIDI through its `freq`, `gain` and `gate` controls or as a mono effect, and turns the program's sliders into parameters that can be automated. Example programs include filters, a pluck and a pad.

### [Orbiters](https://plantasia.space)

<div><a href="https://plantasia.space"><img width="60%" class="mx-auto d-block" src="img/orbiters.jpg" alt="Orbiter Studio: a track player feeding a reverb whose amount is mapped to the X axis of a Three.js world"></a> </div>

[Orbiters](https://plantasia.space) by [Plantasia Space](https://github.com/plantasia-space) (AGPL-3.0, [source](https://github.com/plantasia-space/orbiters), [documentation](https://docs.plantasia.space/docs/orbiters)) are playable audio scenes for the Plantasia Space worlds: an instrument or a track player, a rack of audio and MIDI effects, a Three.js world, and parameters mapped to touch, to a phone used as a sensor remote, to nine LFOs, to the keyboard or to MIDI, with a transport that stays in sync between players in live sessions. Its 58 modules are Faust programs compiled to WebAssembly with faustwasm and run as AudioWorklets: subtractive, FM, wavetable, analog and SID-style synthesizers, drum and percussion synths and a sampler, some thirty effects from filters and delays to a pitch shifter and a frequency shifter, and even the MIDI effects (arpeggiator, chord, step and drum sequencers). When a rack chains a note generator, MIDI effects and an instrument, the browser composes them into one Faust program and compiles it on the fly with libfaust, and the build also draws the block diagram of every module.

### [React Web Audio Guitar Studio](https://github.com/Kutalia/react-webaudio-5150)

<a href="https://github.com/Kutalia/react-webaudio-5150"><img width="65%" class="mx-auto d-block" src="img/reactwebaudio5150.png"></a>

React Web Audio Guitar Studio is an online real-time Web Audio based all-in-one guitar studio, using native plugins written on Faust, compiled on-demand, and ran in a browser.

### [Resonance Lab](https://ktforce.github.io/resonance-lab/)

<div><a href="https://ktforce.github.io/resonance-lab/"><img width="60%" class="mx-auto d-block" src="img/resonance-lab.jpg" alt="Resonance Lab: eight strings tuned to a pentatonic scale, with the string material, tension and tuning controls and the computed fundamental"></a> </div>

[Resonance Lab](https://ktforce.github.io/resonance-lab/) by [KTForce](https://github.com/KTForce) (MIT, [source](https://github.com/KTForce/resonance-lab)) is a set of interactive physical models in the browser. Strings drawn on a canvas are plucked or strummed, their length setting the pitch through Mersenne's law; bars, tuned marimba bars, circular membranes and square plates are struck at a chosen position, and a live spectrum lays the measured output over the predicted partials. Both models are written in Faust: `strings.dsp` is an extended Karplus-Strong waveguide with a pluck-position comb filter, a frequency-dependent loss filter, all-pass dispersion for stiffness and Lagrange fractional-delay tuning, and `struck.dsp` a bank of modal resonators whose mode ratios come from the analytic solutions for beams, membranes and plates. They are compiled ahead of time with `faust2wasm-ts` and run in AudioWorklet nodes.

### [RSGP](https://rsgp.raphaelforment.fr/)

<div><a href="https://rsgp.raphaelforment.fr/"><img width="60%" class="mx-auto d-block" src="img/rsgp.jpg" alt="RSGP showing a grid of eight waveform variations of its four-operator FM engine, next to the list of engines"></a> </div>

[RSGP](https://rsgp.raphaelforment.fr/) (Random Sample Generator and Processor) by [Raphaël Forment](https://raphaelforment.fr), the author of [Cagire](#cagire) (GPL-3.0, [source](https://git.raphaelforment.fr/BuboBubo/rsgp)), is a browser application that makes new sounds for musicians. A sound is generated by one of its synthesis engines, mutated, sent through a chain of random processors and exported as a WAV file; a corpus mode generates up to a million sounds and places them on a map by their audio features. Every sound is a reproducible recipe. 43 of its engines (FM, drums, Karplus-Strong, bowed and blown models, Benjolin...) and 56 of its processors (reverbs, tape echo, pitch shifters, filter sweeps, wavefolder...) are Faust programs, compiled ahead of time to WebAssembly with a shared `rsgp.lib` and rendered offline in web workers by [faustwasm](https://github.com/grame-cncm/faustwasm).

### [Sourdaw](https://github.com/jcosta33/sourdaw)

<div><a href="https://github.com/jcosta33/sourdaw"><img width="65%" class="mx-auto d-block" src="img/sourdaw.png" alt="Sourdaw showing the Nebula Drift demo arrangement, instrument browser and track inspector"></a> </div>

[Sourdaw](https://www.sourdaw.studio/) is an open-source digital audio workstation for desktop Chromium browsers, with an Electron desktop shell. It combines multitrack recording and arrangement, MIDI editing, a mixer, routing, automation, built-in instruments and effects, and peer-to-peer collaboration. An integrated AI agent can assist with production tasks through natural-language requests. Its Faust instruments and effects, including FM synthesis, electric piano, reverbs, delays and dynamics processors, are compiled on demand to WebAssembly AudioWorklets using [faustwasm](https://github.com/grame-cncm/faustwasm).

### [Speaker Test](https://www.akari-audio.de/en/speaker-test/)

<div><a href="https://www.akari-audio.de/en/speaker-test/"><img width="45%" class="mx-auto d-block" src="img/speaker-test.jpg" alt="Two loudspeakers on stands with a measurement microphone between them"></a> </div>

[Speaker Test](https://www.akari-audio.de/en/speaker-test/) by [Akari Events](https://www.akari-audio.de/en/), a sound system rental company in Berlin (MIT, [source](https://github.com/akarievents/speaker-test)), is a loudspeaker test in the browser, in English and German: left and right, pink noise, a test tone from 20 Hz to 20 kHz, a 30-second sweep, bass steps and a polarity check. All the signals come from one short Faust program, `testtones.dsp` (`no.pink_noise`, `os.osc`, a logarithmic sweep, low-passed noise for the polarity check), with the same RMS level so that nothing jumps when switching; it is compiled to a WebAssembly module of 8 KB that runs in an AudioWorklet, and a Node script measures the level, frequency and polarity of each signal.

### [Stellate](https://stellate.app)

<div><a href="https://stellate.app"><img width="55%" class="mx-auto d-block" src="img/stellate.jpg" alt="Stellate in the browser: a globe centered on Rome for Gregorian chant in 600, above a list of genres with their date and city, and a transport bar"></a> </div>

[Stellate](https://stellate.app) by [Aboard](https://github.com/aboard-io) ([source](https://github.com/aboard-io/stellate)) is a generative music instrument in the browser: 274 genres are points in a deterministic vector space, drawn as a star map, and a path drawn across the map plays the music of wherever it is, rendered live. The synthesis models of its engine, first written in Csound, were ported to Faust: the repository holds 96 `.dsp` files, for the drums, the basses, the other voices and the per-voice effects, precompiled to WebAssembly modules and checked voice by voice against the Csound engine.

### [Striso Studio](https://github.com/markmarijnissen/strisostudio)

<div><a href="https://github.com/markmarijnissen/strisostudio"><img width="40%" class="mx-auto d-block" src="img/virtual-striso.png"></a>  </div>

Striso Studio by [Mark Marijnissen](http://www.markmarijnissen.com) (no license stated) is a web application, built with Nuxt and Vue, around the [Striso](http://www.striso.org), an expressive keyboard instrument with an isomorphic note layout. Its [virtual Striso](https://strisostudio.web.app/board/) shows notes on the DCompose layout and takes tilt, bend and motion-sensor input, with MIDI input and output, a MIDI file player and peer-to-peer connections between devices. Its sound is the Striso's onboard synthesizer: the `synth.dsp` program of the Striso firmware, six voices built with the firmware's `fast.lib`, [compiled by Faust 2.40 to WebAssembly](https://github.com/markmarijnissen/strisostudio/tree/main/static) for the browser. An experimental page connects a virtual Striso to the Faust IDE to edit that synthesizer live.

### [Synchromy](https://etienne.design/tools/synchromy/en/)

<div><a href="https://etienne.design/tools/synchromy/en/"><img width="60%" class="mx-auto d-block" src="img/synchromy.jpg" alt="Colorful patterned shapes on the Synchromy canvas next to the drawing controls"></a> </div>

[Synchromy](https://etienne.design/tools/synchromy/en/) by [Étienne Mineur](https://etienne.design/) (MIT, [source](https://github.com/etiennemineur/synchromy)) is a browser instrument for generative drawing and music, inspired by Norman McLaren’s film of the same name. Each stroke produces a shape and a sound. Its mastering chain, `maitre.dsp`, uses Faust compiled to WebAssembly for send reverb, multiband compression, soft clipping and a look-ahead limiter.

### [SYNTH-D](https://davidirvine.github.io/synth-d/)

<div><a href="https://davidirvine.github.io/synth-d/"><img width="60%" class="mx-auto d-block" src="img/synth-d.jpg" alt="The SYNTH-D panel in the browser: oscillators, mixer, filter and envelope knobs, effects, and the keyboard with its pitch and mod wheels"></a> </div>

[SYNTH-D](https://davidirvine.github.io/synth-d/) by [David Irvine](https://github.com/davidirvine) ([source](https://github.com/davidirvine/synth-d)) is a monophonic subtractive synthesizer in the browser, inspired by the Moog Model D. It has three oscillators with six waveforms each, the third one usable as an LFO, a noise source, a ladder filter and an amplifier with their ADSR envelopes, glide, spring-loaded mod and pitch wheels, an oscilloscope, an on-screen keyboard, and Web MIDI input with MIDI learn. The whole signal path is one Faust program, `synth.dsp`, compiled to WebAssembly with faustwasm and run in an AudioWorklet, whose controls the Svelte interface sets by name: the oscillators come from `os.sawtooth`, `os.triangle`, `os.square` and `os.pulsetrain`, the filter is `ve.moog_vcf_2bn`, and they are followed by a tape delay with wow and a saturated feedback path, and by a reverb built on `re.mono_freeverb`.

### [Synthlet](https://github.com/danigb/synthlet)

[Synthlet](https://github.com/danigb/synthlet) by [danigb](https://github.com/danigb) (MIT, [documentation](https://danigb.github.io/synthlet/docs/quick-start)) is a collection of audio modules for the browser, implemented as AudioWorklets and published on npm, as one package or module by module. Each module is a node that is connected into an existing Web Audio graph with `connect()` and automated through its `AudioParam`s: envelopes, oscillators, filters and effects that the Web Audio API does not have. Two packages are built on the Faust libraries: the reverb-delay module is generated from `re.greyhole`, and the virtual analog filters (Korg 35 low-pass and high-pass, diode ladder, Oberheim, and two Moog ladders) start from `vaeffects.lib`, the two Moog ladders with a nonlinear feedback path of their own.

### theGuen browser 90s samplers

Browser homages to the samplers and editors of the 90s by [theGuen](https://github.com/theGuen).

#### [DigiPhrase '96](https://theguen.github.io/digiphrase96/)

<div><a href="https://theguen.github.io/digiphrase96/"><img width="50%" class="mx-auto d-block" src="img/digiphrase-96.jpg" alt="DigiPhrase '96 interface with a waveform view, a seven-segment frame display, trim, loop, pitch and beat loop buttons, and a grid of 16 pads"></a> </div>

[DigiPhrase '96](https://theguen.github.io/digiphrase96/) (MIT, [source](https://github.com/theGuen/digiphrase96)) is a 16-pad phrase sampler for the browser, inspired by the workflow of the Akai S20. It samples from any input at 32 kHz down to 8 kHz, trims and loops on a zoomable waveform, matches tempos with a beat-loop function, plays the pads from the keyboard or from Web MIDI, and records pad performances into a four-track sequencer with free timing, all within a selectable 1, 4 or 16 MB of memory like the original. Its offline effects (a reverb on `re.zita_rev1_stereo`, a delay, a phaser, a vinyl simulator ported from the nbtbl VinylSim plugin, and a four-band "sub control" compressor) are written in Faust in `fx/*.dsp` and compiled to WebAssembly with `faust -lang wasm`, the same effects as in its sibling [Digitrack 96](#digitrack-96).

#### [Digitrack 96](https://theguen.github.io/digitrack96/)

<div><a href="https://theguen.github.io/digitrack96/"><img width="60%" class="mx-auto d-block" src="img/digitrack-96.jpg" alt="Digitrack 96 interface with four tracks named Drums, Bass, Sample and Vox, each with volume, pan and filter sliders, a timeline and a red seven-segment time display"></a> </div>

[Digitrack 96](https://theguen.github.io/digitrack96/) (MIT, [source](https://github.com/theGuen/digitrack96)) is a four-track wave editor for the browser, a homage to the pre-DAW era, that installs as an app and works offline. Pieces of audio are dragged, trimmed, faded, stretched like tape and placed by ear, with no tempo grid, under deliberate 1990s limits: 64 MB of 16-bit sample memory and editing locked during playback. Its FX dialog renders an effect into a new sample: the reverb, delay, phaser, vinyl and multiband compressor are Faust programs in `fx/*.dsp`, compiled to WebAssembly with `faust -lang wasm` by `scripts/build-fx.sh`, and the compiled modules are committed so that building the app needs no Faust.

### [unimcom](https://github.com/materializepath/unimcom)

<div><a href="https://github.com/materializepath/unimcom"><img width="55%" class="mx-auto d-block" src="img/unimcom.jpeg"></a> </div>

[unimcom](https://unimcom.materialize.fun) is an experimental, motion-modulated Faust DSP control surface: a buildless static PWA that turns an ambient Faust/WebAssembly DSP into a dense, tactile control surface for shaping drone states through presets, device-motion modulation, and shareable preset transfer codes. It exposes a 61-parameter control grid generated directly from the DSP's UI descriptor, with a monochrome, CRT/HUD-inspired interface.

### [Vici](https://dj.woundup.org/)

<div><a href="https://dj.woundup.org/"><img width="55%" class="mx-auto d-block" src="img/vici.jpg" alt="Vici DJ app in the browser: two decks with hot cue pads, loops, sampler and smart effects, a mixer with gain, EQ and filter knobs, and a crossfader"></a> </div>

[Vici](https://dj.woundup.org/) by [Ryan N](https://github.com/ryanncode) (AGPL-3.0, [source](https://github.com/ryanncode/vici)) is a dual-deck DJ auto-mixing application in the browser. It reads local music folders without uploading them, organizes playlists, and crossfades by itself from one track to the next when a track reaches its outro marker. Each deck has a 3-band EQ, a DJ filter, an FX unit (tape echo, FDN reverb, phaser, beat roll and dub siren), a pitch fader and tempo sync. The two decks are AudioWorklet nodes routed into a master DSP graph written in Faust and run with `@grame/faustwasm`.

### [Volume Booster](https://github.com/LisandroNahuelH/volume-booster)

<div><a href="https://github.com/LisandroNahuelH/volume-booster"><img width="60%" class="mx-auto d-block" src="img/volume-booster.jpg" alt="The Volume Booster popup in Chrome"></a> </div>

[Volume Booster](https://github.com/LisandroNahuelH/volume-booster) (MIT) is a Chrome extension that makes a tab louder than the page allows, processing its audio locally. It captures the tab on request and plays it back through a WebAudio graph built around a Faust AudioWorklet, compiled to WebAssembly at build time from the mono and stereo `.dsp` files of the project. It also has an optional lane that boosts all sites automatically and remembers settings per site, and it is published on the Chrome Web Store.

### [Wam-Studio](https://github.com/Brotherta/wam-studio)

<div><a href="https://github.com/Brotherta/wam-studio"><img width="60%" class="mx-auto d-block" src="img/wam-studio.jpg"></a> </div>

Wam-Studio’s is an online tool for creating audio projects that you can imagine as multi-track music. Each track corresponds to a different "layer" of audio content that can be recorded, edited, or just integrated (using audio files for example). Some track can be used to control virtual instruments: in that case we record the sound that is generated internally by these virtual instruments (and played using a MIDI piano keyboard, for example).

Tracks can be added or removed, played isolated or with other tracks. They can also be "armed" for recording, and when the recording starts, all other tracks will play along, while the armed track will record new content.

Wam-Studio can host [WAM plugins](https://github.com/webaudiomodules) and in particular [Faust ones](https://github.com/webaudiomodules/wam-examples), which can be built following [this tutorial](https://docs.google.com/document/d/1HDEm4m_cD47YBuDilzGYiANYQDktj56Njyv0umGYO6o/edit#heading=h.lhqrbk1zktwy).

### [waveform-playlist](https://naomiaro.github.io/waveform-playlist/)

<div><a href="https://github.com/naomiaro/waveform-playlist"><img width="70%" class="mx-auto d-block" src="img/waveform-playlist.png" alt="waveform-playlist: four tracks with their waveforms, mute, solo and volume controls, and a time selection"></a> </div>

[waveform-playlist](https://github.com/naomiaro/waveform-playlist) by [Naomi](https://naomiaro.com) is a widely used open-source multitrack audio editor and player for the browser (MIT), built with React, Tone.js and the Web Audio API: canvas waveforms, clip editing, effects, recording, annotations, MIDI playback and WAV export. Its family of web components, dawcore, includes `@dawcore/faust`, which compiles Faust code in the browser to WAM 2.0 plugins with [faust2wam](https://github.com/Fr0stbyteR/faust2wam): `addFaustEffect()` on the editor or on a track inserts the compiled effect in the master or track chain, and every slider and checkbox of the program becomes a WAM parameter, with an automatically generated interface.

### [Web Audio Modules](https://github.com/webaudiomodules)

<div><a href="https://github.com/webaudiomodules"><img width="65%" class="mx-auto d-block" src="img/wam-modules.png"></a>  </div>

Web Audio Modules are an open source framework facilitating the development of high-performance Web Audio plugins (instruments, realtime audio effects and MIDI processors). They can be developed using JavaScript and Web standards or compiled from C, C++ code, and domain-specific languages such as Faust or Csound.
The [Faust Web IDE](https://faustide.grame.fr) contains an integrated GUI builder, read a [tutorial here](https://docs.google.com/document/d/1HDEm4m_cD47YBuDilzGYiANYQDktj56Njyv0umGYO6o/edit?usp=sharing).

### [Web Synth](https://github.com/Ameobea/web-synth)

<a href="https://github.com/Ameobea/web-synth"><img width="80%" class="mx-auto d-block" src="img/web_synth.png"></a>

This is a web-based DAW (Digital Audio Workstation) written in Rust/WebAssembly and TypeScript with extensive Faust language integration with dynamic remote code compilation and executing via WebAssembly. Follow the [demo here](https://www.youtube.com/watch?v=DDWYhueiqOc).

### [Zither](https://zither.elf.org)

<div><a href="https://zither.elf.org"><img width="60%" class="mx-auto d-block" src="img/zither.jpg" alt="The Zither playing surface: rows of note keys, one row per string"></a> </div>

[Zither](https://zither.elf.org) by [Roger E Critchlow Jr](https://elf.org) (MIT, [source](https://github.com/recri/zither-pwa)), the author of [keyer](#keyer), is a stringed instrument for any device with a touchscreen and a web browser, installable as a Progressive Web App. Its instruments are Faust programs compiled with faustwasm by a Makefile: Karplus-Strong and extended Karplus-Strong strings, nylon, steel and electric guitars, a bass and a sitar, built on the physical models of the Faust libraries.

## Live coding, languages and patchers

Faust inside other environments: live-coding languages, Pure Data, Max, SuperCollider, VCV Rack, TouchDesigner, modular patchers.

### [abclib library](https://github.com/CICM/abclib)

<div><a href="https://github.com/CICM/abclib"><img width="60%" class="mx-auto d-block" src="img/abclib.png"></a> </div>

abclib library is released by the CICM / MUSIDANSE (Centre de Recherches Informatique et Création Musicale, Paris 8 University) and is the result of 20 years of research, teaching and creation in mixed music, expressed as a set of codes in Faust language. The main topics addressed are: spatial sound processing and synthesis using ambisonics, multi-channel sound processing and utility objects for mixed music.

### Albert Gräf Pd and Pure tools

Albert Gräf ([agraef](https://github.com/agraef)) maintains Faust tools for Pure Data and the Pure language.

#### [faustgen2~](https://github.com/agraef/pd-faustgen)

<a href="https://github.com/agraef/pd-faustgen"><img width="60%" class="mx-auto d-block" src="img/faustgen2.png"></a>

The faustgen2~ object is a Faust external for Pd a.k.a. [Pure Data](http://msp.ucsd.edu/software.html), Miller Puckette's interactive multimedia programming environment.

#### [faust-mcp](https://github.com/agraef/faust-mcp)

This package provides a [Pd](http://puredata.info) abstraction mcp.pd (along with some helper abstractions and externals) which lets you control your [Faust](http://faust.grame.fr) instruments and effects more conveniently with control surfaces utilizing the Mackie Control Protocol (MCP).

#### [pd-remote](https://github.com/agraef/pd-remote)

<div><a href="https://github.com/agraef/pd-remote"><img width="45%" class="mx-auto d-block" src="img/pd-remote.jpg" alt="Pd patch window with a waveform array, a luatab object and the pd-remote abstraction used for live-coding remote control"></a> </div>

This is a simplified and unified version of the Pd remote control helpers that I've been distributing with various Pd externals such as [pd-faust](https://github.com/agraef/pure-lang/tree/master/pd-faust) and [pd-lua](https://github.com/agraef/pd-lua) over the years. The present implementation will work with any of these and replaces the more specialized versions. It takes the form of a Pd abstraction pd-remote.pd and an accompanying pd-remote.el elisp file for Emacs.

### [Antescofo](https://antescofo-doc.ircam.fr/UserGuide/intro/)

<div><a href="https://antescofo-doc.ircam.fr/UserGuide/intro"><img width="55%" class="mx-auto d-block" src="img/antescofo.png"></a>  </div>

Antescofo is a coupling of a real-time listening machine with a reactive and timed synchronous language developed at [IRCAM](https://www.ircam.fr). The language is used for authoring of music pieces involving live musicians and computer processes, and the real-time system assures its correct performance and synchronization despite listening or performance errors. Antescofo audio DSP processes [can be described with Faust](https://hal.archives-ouvertes.fr/hal-01257524/document), using libfaust dynamic version of the Faust compiler.

### [arco4 - sound synthesis engine and framework](https://github.com/rbdannenberg/arco)

Arco is a sound synthesis engine that offers dynamic patching of of unit generators. It is designed to operate as a small embedded server, running either in its own process or within an application. In the spirit of "smaller is better," Arco DSP is mainly [delegated to FAUST](https://github.com/rbdannenberg/arco/blob/main/doc/building.md#defining-a-new-ugen-using-faust), leveraging a wide range of existing algorithms. Arco control is delegated to external languages connecting through O2, which supports running Arco within the same application, in a separate process or even on a remote networked host. Arco should be a nice alternative to libpd as an embedded sound engine. The author is mainly using Arco in tandem with Serpent, a real-time Python-like scripting language, but other language bindings are possible.

### [blech](https://codeberg.org/crop/blech)

A DSP engine inspired by SuperNova, written in Rust, with digital signal processors generated using Faust. The monorepo organizes FAUST build tools, UI code generation, and the blech framework itself, including crates for building Faust DSPs, generating type-safe parameter access through enums from Faust's JSON metadata, creating plugin wrappers, and managing multiple interconnected DSP processes through a node-graph architecture.

### [Cagire](https://git.raphaelforment.fr/BuboBubo/Cagire)

<div><a href="https://git.raphaelforment.fr/BuboBubo/Cagire"><img width="55%" class="mx-auto d-block" src="img/Cagire.png"></a> </div>

[Cagire](https://cagire.raphaelforment.fr) is a terminal step sequencer for live coding, where every step in a pattern is a small Forth program that is compiled and played in real time. It bundles a complete synthesis and sampling engine, so nothing else is needed to make sound: oscillators, FM, Karplus-Strong, drum models, samplers, filters, effects, and bus sends are all built in and controlled from the same stack-based, generative language. It runs in the terminal or as a desktop window on macOS, Linux, and Windows, and synchronises with other software and hardware over MIDI and Ableton Link. The audio engine is [Doux](https://git.raphaelforment.fr/BuboBubo/doux), a Rust port of Dough, where every filter and most of the effects are written in Faust.

### [Clausters](https://github.com/smrg-lm/clausters)

Clausters is a port of SuperCollider's scsynth audio server to Rust: a real-time audio synthesis server controlled over OSC, with the same node-tree model and command set. Its main addition over scsynth is the FaustDef — a synth definition written in Faust and JIT-compiled by the server with LLVM — as an alternative to SuperCollider's UGen graphs, which Clausters also supports through its own JSON SynthDef format.

### [EarTone Toolbox](https://ccrma.stanford.edu/~chechile/eartonetoolbox/main.html)

<a href="https://ccrma.stanford.edu/~chechile/eartonetoolbox/main.html"><img class="mx-auto d-block" src="img/eartone.jpg"></a>

The Ear Tone Toolbox is a collection of unit generators for the production of auditory distortion product synthesis.

### [EnvelopForLive](https://github.com/EnvelopSound/EnvelopForLive)

<div><a href="https://github.com/EnvelopSound/EnvelopForLive"><img width="60%" class="mx-auto d-block" src="img/E4L-banner.png"></a> </div>

The nonprofit mission of [Envelop](http://envelop.us) is to connect and inspire community through immersive listening. Our [listening spaces](https://envelop.us/page/listening-spaces) envelop the audience in pristine 3D sound, amplifying the power of music and nurturing our ability to listen together. Some Max/MSP externals are [written in Faust](https://github.com/EnvelopSound/EnvelopForLive/tree/master/externals).

### [ExternalChugins](https://github.com/celestebetancur/ExternalChugins)

[Chugins](https://chuck.cs.princeton.edu/extend/), short for "ChucK plugins," are plugins for the [ChucK programming language](https://chuck.stanford.edu). ChucK is an audio programming language that allows for real-time synthesis, composition, and performance of music. Chugins extend the functionality of ChucK by providing additional classes, objects, and modules that can be used to create more complex and intricate music and sound designs. ExternalChugins are a set of chugins exported from Faust.

### [FaucK](https://ccrma.stanford.edu/~rmichon/fauck/)

<a href="https://ccrma.stanford.edu/~rmichon/fauck/"><img class="mx-auto d-block" src="img/fauck.jpg" alt="Card image cap"></a>

FaucK is a Chugin allowing to combine the powerful, succinct Functional AUdio STream (Faust) language with the strongly-timed ChucK audio programming language. FaucK allows programmers to on-the-fly evaluate Faust code directly from ChucK code and control Faust signal processors using ChucK's sample-precise timing and concurrency mechanisms. The goal is to create an amalgam that plays to the strengths of each language, giving rise to new possibilities for rapid prototyping, interaction design and controller mapping, pedagogy, and new ways of working with both Faust and ChucK.

### [Faust in Cables.gl](https://av.tib.eu/media/67445)

<div><a href="https://av.tib.eu/media/67445"><img width="50%" class="mx-auto d-block" src="img/faust-cables.jpg"></a> </div>

Explore the dynamic integration of the Faust audio library within Cables in this video. This segment delves into the intricacies of generating rich audio experiences on the web, leveraging Faust's advanced capabilities for real-time audio synthesis with synthesizers and oscillators. Discover how to seamlessly compile, modify, and visualize audio within Cables, enhancing your projects with intricate audio-visual synchronization and interactive controls, inviting viewers to contribute and experiment with this powerful tool.

### [FaustMod](https://github.com/thepacket/faustmod)

<div><a href="https://github.com/thepacket/faustmod"><img width="55%" class="mx-auto d-block" src="img/faustmod.png"></a> </div>

[FaustMod](https://faustmod.fly.dev/) is a browser-based modular audio synthesis IDE: patch DSP components together on a node canvas (built with rete.js), hear the result live, and write your own DSP in a built-in Faust editor. DSP is written in Faust and compiled to WebAssembly AudioWorklets running directly in the browser, with a searchable palette of nearly 700 precompiled Faust DSP blocks — oscillators, filters, sequencers, meters, and more.

### [faustmodular](https://github.com/orlarey/faustmodular)

<div><a href="https://orlarey.github.io/faustmodular/"><img width="65%" class="mx-auto d-block" src="img/faustmodular.png" alt="A sequenced voice in faustmodular: Clock, Sequencer, Quantizer, VCO, LFO, VCF, ADSR and VCA modules connected with cables"></a> </div>

[faustmodular](https://orlarey.github.io/faustmodular/) is a modular synthesizer that runs in the browser, with no installation or account. Each of its more than 200 modules is a small Faust program: oscillators, filters, envelopes, sequencers, effects, reverbs and physical models, taken from a Modular family, from the [Faust Playground](https://faustplayground.grame.fr) and from the Faust libraries. Modules are connected with cables channel by channel, and any setting can be modulated by any signal, using the [widget modulation](https://faustdoc.grame.fr/manual/syntax/#widget-modulation) mechanism of the Faust language. A module's code can be opened and edited in [faustcode](https://orlarey.github.io/faustcode/), the module being updated in place each time it is saved. New modules can also be written or imported from `.dsp` files, everything being compiled in the browser.

### [Faust.quark](https://github.com/madskjeldgaard/faust.quark)

This SuperCollider package makes it possible to create SuperCollider packages (Quarks) containing plugins written in Faust code. With this, you can distribute plugins written in Faust and make it easy for others to install, compile or uninstall them. It also contains some simple interfaces for the `faust` and `faust2sc.py` commands used behind the scenes.

### [FaustScript](https://roomi-fields.com/projects/faustscript/)

FaustScript by [roomi-fields](https://www.roomi-fields.com) (MIT) is an experimental live-coding language on top of Faust. In Faust a name is a macro, so no expression can point at an instance that is already running; FaustScript adds the two things live performance needs: naming one instance, and acting on it while it plays. `let lpf1 fi.lowpass(fc=800)` places one filter, which can then be rewired, bypassed, replaced with its memory kept, or removed. A FaustScript program computes nothing itself: it is translated into Faust, with sliders and their real bounds taken from a catalogue of 1,172 modules of the Faust libraries, and Faust compiles it; recompiling one module takes about 35 ms with libfaust in WebAssembly.

### [Field 4](https://openendedgroup.com/field4)

<div><a href="https://openendedgroup.com/field4/faust/"><img width="60%" class="mx-auto d-block" src="img/field-4.jpg" alt="A Faust program in a Field 4 box, with the compiler's undefined symbol error shown on its line"></a> </div>

[Field 4](https://openendedgroup.com/field4) by [OpenEndedGroup](http://openendedgroup.com) (AGPL-3.0, [source](https://github.com/OpenEndedGroup/Field4)) is a live-coding environment for graphics, sound, data visualization and new media art, written in Kotlin, for macOS, Linux and Windows. It embeds the Faust compiler, as WebAssembly, so nothing has to be installed: a `#faust` region in a Kotlin string is compiled and played through Field's audio engine, its sliders become Field controls, errors are shown on their line, completion knows the standard libraries, and patterns play polyphonic Faust instruments, live or rendered offline.

### [Fragment Audio Server](https://github.com/grz0zrg/fas) and Fragment

<a href="https://github.com/grz0zrg/fas"><img width="70%" class="mx-auto d-block" src="img/fas.png"></a>

Fragment Audio Server (FAS) is a high performance pixels-based graphical audio synthesizer implemented as a WebSocket server with the C language (C11). [Faust](https://faust.grame.fr/), is embedded (when compiled with `WITH_FAUST`) and allow to dynamically extend FAS bank generators and effects with custom one written with the Faust DSP specification language. FAS is the audio engine used in [Fragment](https://github.com/grz0zrg/fsynth) , the Collaborative Graphical Audio Synthesizer. Follow the [demo here](https://www.youtube.com/watch?v=Tm6TkQdTYPk).

### [Gwion](https://github.com/Gwion/Gwion)

<a href="https://github.com/Gwion/gwion-plug/tree/master/Faust"><img width="80%" class="mx-auto d-block" src="img/gwion.png"></a>

Gwion is a programming language aimed at making music. It is strongly inspired by [ChucK](http://chuck.stanford.edu) and can use a set of [plugins for Gwion](https://github.com/Gwion/gwion-plug). One allows to use the [libfaust](https://github.com/Gwion/gwion-plug/tree/master/Faust) library to JIT compile and run DSP code on the fly. The [faust2gw](https://github.com/Gwion/gwion-plug/tree/master/faust2gw) tool allows to produce statically compiled modules.

### [HOA Library](https://github.com/CICM/HoaLibrary-Light)

<a href="https://github.com/CICM/HoaLibrary-Light"><img class="mx-auto d-block" src="img/hoa.jpg"></a>

HOA Library allows musicians and composers to synthesize, transform and render sound fields in a creative and artistic way. This library facilitates the understanding and the appropriation of key concepts of ambisonics. Thanks to original graphical interfaces a lot of new signal processings are allowed like diffuse sound field synthesis, perspective distorsion or spatial filtering. HOA library is open-source and free and offers a set of C++ and [FAUST classes](https://github.com/CICM/HoaLibrary-Faust) and implementation for Max, PureData and Unity.

### [HyperDSP](https://github.com/myrqyry/hyperdsp)

[HyperDSP](https://github.com/myrqyry/hyperdsp) by [myrQyry](https://github.com/myrqyry) (GPL-2.0) is a set of audio filters for [OBS Studio](https://obsproject.com), the streaming and recording software: microphone coloration, guitar pedals and amplifiers, convolution, clock sync, and an effect graph with a graphical Effect Builder that also hosts LADSPA, LV2 and CLAP plugins. Its _HyperDSP Faust (trusted DSP)_ filter loads a local `.dsp` file and compiles it with the interpreter backend of libfaust, through the C API, when the settings change. Up to 64 controls declared in the Faust program become OBS properties, a mono program runs on each channel of the source, and a program that fails to compile leaves the last valid one running. A Csound and Cabbage filter works the same way.

### [INScore](https://inscore.grame.fr)

<div><a href="https://inscore.grame.fr"><img width="70%" class="mx-auto d-block" src="img/inscore.jpg"></a>  </div>

INScore is an open source framework for the design of interactive, augmented, live music scores. Augmented music scores are graphic spaces providing representation, composition and manipulation of heterogeneous and arbitrary music objects (music scores but also images, text, signals...), both in the graphic and time domains. Audio DSP processes and effects can be described using Faust.
The environment runs as a native application but also in the Web. Faust programs are only supported by the [online version](https://inscoreweb.grame.fr).

### [Interactive Granular Texture Synthesiser](http://lyva.me/interactive-synth/)

<div><a href="http://lyva.me/interactive-synth/"><img width="60%" class="mx-auto d-block" src="img/interactive-synth.png"></a> </div>

An interactive granular texture synthesiser built in TouchDesigner, utilising real time signal processing of the domain-specific language Faust (functional audiostream), and the corresponding TD_Faust operator.

### [JSPatcher](https://github.com/Fr0stbyteR/jspatcher)

<a href="https://github.com/Fr0stbyteR/jspatcher"><img width="70%" class="mx-auto d-block" src="img/jspatcher.png"></a>

JSPatcher is a Visual Programming Language (VPL) in Max/PureData style on the web with following features:

- Patch WebAudio native AudioNodes
- Play with JavaScript Web APIs
- Import and patch external JavaScript modules
- Customize AudioWorklet DSPs with Faust

A presentation video can be [seen here](https://www.youtube.com/watch?v=ttdXz_hjbAM).

### [Kairotic](https://bonuoq.github.io/kairotic/)

[Kairotic](https://github.com/bonuoq/kairotic) (MPL-2.0) is a collaborative visual-acoustic space for musical improvisation, composition and performance, running in the browser: a patcher where code and patch are the same work, with a branching shared history, an EDN tree for musical notation and Verovio scores. It is written in ClojureScript, interpreted without a compiler, and its `faust~` boxes hold Faust code, which can use the Faust libraries, compiled in the page by faustwasm.

### [Karya](https://github.com/elaforge/karya)

<div><a href="https://github.com/elaforge/karya"><img width="40%" class="mx-auto d-block" src="img/evvari.png"></a> </div>

Karya is a score language editor with support for scales, instrumental techniques, and ornaments, with special support for Balinese, Javanese, and Carnatic music. It has backends for MIDI, supercollider OSC, lilypond, and an incremental audio renderer that uses Faust or samples. You can write instruments in Faust and integrate them into a score along with samples and MIDI instruments. Due to incremental rendering, even computationally expensive instruments are not a problem.

### [Kiwi](https://github.com/Musicoll/Kiwi)

<div><a href="https://github.com/Musicoll/Kiwi"><img width="60%" class="mx-auto d-block" src="img/kiwi.png"></a>  </div>

Kiwi is a graphical programming environment dedicated to music and sound creation, such as Max or Pure Data softwares, but offering a real-time collaborative approach: Kiwi allows several distant users to work simultaneously on the same patch hosted online.

Kiwi is part of the French ANR-funded MUSICOLL project that unites the CICM and OhmForce. The main goal of this project is to study how collaboration can enhance the way digital audio music composition is taught and more generally how it can renew music creation practices and improve its workflow.

Faust DSP programs can be dynamically compiled as objects included in the patch. An extended presentation of the system can be found in this [IFC 2020 paper](https://ifc20.sciencesconf.org/332586/17_SVIDZINSKI_MESSINA_W_2.pdf).

### [Komet](https://codeberg.org/madskjeldgaard/komet)

<div><a href="https://codeberg.org/madskjeldgaard/komet"><img width="80%" class="mx-auto d-block" src="img/komet.png"></a>  </div>

Komet is a computer music / sound system by Mads Kjeldgaard written in [SuperCollider](https://github.com/supercollider/supercollider) and [Faust](https://faust.grame.fr).

Komet is a computer music system that makes advanced synthesis operations and composition easier. It auto generates thousands of synthesizer variations from simple recipes and offers a range of DAW-like features such as effect chains (like on channel strips) and other conveniences. It can work natively in stereo, multichannel or high order ambisonics mode with the flick of a switch, allowing the same compositions to be used in different sound systems.

### [krach](https://krach.io)

[krach](https://krach.io) (GPL-2.0, [source](https://github.com/krachio/noise)) is a live coding audio system in Python. A synth or an effect is a Python function built from DSP primitives: it is compiled to Faust, then to native code by the Faust LLVM JIT compiler, inside an audio engine written in Rust. Synths are the nodes of a graph, where `>>` routes a signal and `@` plays a pattern, and patterns are composable in the manner of TidalCycles, with rational time. A change is heard at once, with hot reload and a crossfade when the graph is swapped. The Python wheel bundles the engine, the Faust compiler and LLVM, for macOS on Apple Silicon and Linux on x86_64.

### [Kuroscillators](https://github.com/nolanlem/Kuroscillators)

<div><a href="https://github.com/nolanlem/Kuroscillators"><img width="40%" class="mx-auto d-block" src="img/kuroscillators.jpg"></a> </div>

Max/MSP objects for audio and rhythmic synthesis using coupled oscillator networks. Coupled Oscillators networks are dynamical systems that describe how ensembles of interacting elements are able to self-organize and synchronize over time. In terms of sensory perception, they have been examined in a wide range of fields including those related to rhythmic entrainment, biomusicology, psychoacoustics, signal processing, and generative music. The DSP is [written in Faust](https://github.com/nolanlem/Kuroscillators/tree/main/Kuroscillators-rhythm/faust-gen-files).

### [lang.faust~ and ui.faust~](https://github.com/uliss/pd-ceammc)

<div><a href="https://github.com/uliss/pd-ceammc"><img width="40%" class="mx-auto d-block" src="img/lang.faust~.jpg"></a> </div>

CEAMMC PureData distribution 2023.02. General purpose Pd distribution and library used for work and education purposes in Centre of electroacoustic music of Moscow Conservatory ([CEAMMC](https://ceammc.github.io/)) and ZIL-electro studio. This repository is an assembly of Puredata that includes the CEAMMC library.

It includes the [lang.faust~](https://ceammc.github.io/pd-help/help-en/lang.faust~.html) and [ui.faust~](https://ceammc.github.io/pd-help/help-en/ui.faust~.html) externals and a lot of [Faust DSP](https://github.com/uliss/pd-ceammc/tree/ceammc/ceammc/faust).

### [Maths](https://github.com/spluta/Maths)

[Maths](https://github.com/spluta/Maths) by Sam Pluta is an emulation of the Make Noise Maths Eurorack module for [SuperCollider](https://supercollider.github.io): a logarithmic-to-exponential function generator that can be triggered or can oscillate. The more efficient of its two versions is written in Faust and compiled to a SuperCollider UGen; its Faust source can also be compiled for Pure Data, Max or other environments.

### [MFP: music for programmers](https://github.com/bgribble/mfp)

<div><a href="https://github.com/bgribble/mfp"><img width="60%" class="mx-auto d-block" src="img/mfp.png"></a> </div>

MFP is an environment for visually composing computer programs, with an emphasis on music and real-time audio synthesis and analysis. It's very much inspired by Miller Puckette's Pure Data (pd) and Cycling 74's MAX/MSP, with a bit of LabView and TouchOSC for good measure. Live coding is possible with embedded Faust with the `faust~` processor.

A couple of YouTube videos [1](https://www.youtube.com/watch?v=1bIXcOFw4t0) and [2](https://www.youtube.com/watch?v=4Q14GiwKx6k&feature=youtu.be) show pre-release versions of it in action. The first of those videos focuses on the live-coding capabilities.

### [Nodeaa](https://nodeaa.pages.dev)

<div><a href="https://nodeaa.pages.dev"><img width="60%" class="mx-auto d-block" src="img/nodeaa.jpg" alt="A Nodeaa patch: a MIDI keyboard and scale feeding a polyphonic synthesizer, through a delay and a gain to the audio output"></a> </div>

[Nodeaa](https://nodeaa.pages.dev) by [August](https://github.com/a200xeaf) (AGPL-3.0, [source](https://github.com/a200xeaf/nodeaa2)) is a modular digital audio workstation in the browser, after Pure Data and Max: nodes are connected by drag and drop, with documentation of each parameter in the interface. It was developed with an accompanying written report and a user survey, both in the repository. Several of its nodes are Faust programs precompiled to WebAssembly: a polyphonic synthesizer, a Karplus-Strong string, a low-pass filter, a delay, an amplifier and a gain.

### [NyxMap](https://github.com/PixelStereo/NyxMap)

<div><a href="https://github.com/PixelStereo/NyxMap"><img width="50%" class="mx-auto d-block" src="img/nyxmap.jpg" alt="NyxMap output view: color bars warped by corner pin, a warped plasma and a rainbow floor grid in perspective, above the GO, GO BACK, STOP and STOP ALL cue buttons"></a> </div>

[NyxMap](https://github.com/PixelStereo/NyxMap) by [Pixel Stereo](http://pixelstereo.com) (AGPL-3.0-or-later, [documentation](https://pixelstereo.github.io/NyxMap/)) is a free instrument for macOS, Windows and Linux that combines projection mapping, live visuals, real-time 3D, pixel mapping over Art-Net, sound and show control, with cues fired on timecode, OSC, MIDI or a Stream Deck. Its sound is written in Faust, through the [pxs-faust](https://github.com/PixelStereo/pxs-faust) library: the NyxSynth instrument (`NyxSynth.dsp`) provides the FM, granular, white and pink noise and video sonification generators, and thirteen `.dsp` effects (filters, EQ, compressor, delay, reverb, chorus...) can be chained on every layer, all compiled to C++ with no Faust installation needed. With libfaust installed, its interpreter also loads the user's own `.dsp` effects, whose controls become parameters like any other in the show.

### [ObjectTalk](https://github.com/goossens/ObjectTalk)

<div><a href="https://github.com/goossens/ObjectTalk"><img width="60%" class="mx-auto d-block" src="img/objecttalk.jpg" alt="The ObjectTalk audio editor: two oscillators, a noise source, a mixer, an envelope, a ladder filter, a phaser and a reverb wired together, with a MIDI keyboard input"></a> </div>

[ObjectTalk](https://github.com/goossens/ObjectTalk) by [Johan Goossens](https://goossens.github.io) (MIT) is a single executable for macOS, Linux and Windows that combines an object-oriented scripting language, a 2D/3D graphics engine, node-based programming, an entity component system, an audio engine and its own development environment, made as a playground to learn with. The audio engine is a node editor in which circuits are wired together into modular synthesizers and effects that run in real time. 38 of these circuits are Faust programs, compiled to C++ headers by a build script: oscillator, filters, envelope and LFO, chorus, flanger, phaser, tremolo, vibrato, reverb, compressor and equalizers, and the parts of a guitar amplifier, with tube preamps, power amps, ten tone stacks, a fuzz and a tube screamer.

### [OpenJammer](https://openjammer.app)

[OpenJammer](https://openjammer.app) by [Milo Presedo](https://github.com/ponderingBGI) (AGPL-3.0, [source](https://github.com/ponderingBGI/openjammer)) is an instrument patched on a canvas and played live, with layer-based looping: its real-time Rust core runs natively in a desktop app, which also hosts VST3, AU and CLAP plugins, and compiled to WebAssembly in the browser. Sounds come from samples, SoundFonts, plugins and code nodes, whose DSP can be written in Faust, also by an AI author built into the app: the `ojfaust` crate compiles the Faust source to a WebAssembly module and builds the node's ports and parameters from the compiler's JSON description, in a compile, error and repair loop.

### [Oroboro Modular](https://www.oroboro.space)

<div><a href="https://www.oroboro.space"><img width="55%" class="mx-auto d-block" src="img/oroboro-modular.jpg" alt="Oroboro Modular patch with clock, wavetable, LFO, ADSR, VCA, delay and plate reverb modules connected by cables, above an on-screen keyboard"></a> </div>

[Oroboro Modular](https://www.oroboro.space) is a modular synthesizer plugin whose modules can be written in Faust. With its [SDK](https://github.com/OroboroModular/OroboroModularSDK) (MIT), a Faust module is a single `.dsp` file that the plugin compiles on the fly, or a compiled module built from a Faust file with `oromod faust build`; compiled modules can also come from Rust, C or VCV Rack 2 plugins. Among [Oroboro's own modules](https://github.com/OroboroModular/OroboroModularModules), the ping-pong delay is written in Faust.

### [ossia score](https://ossia.io)

<a href="https://ossia.io"><img width="55%" class="mx-auto d-block" src="img/ossia-score.png"></a>

Ossia score is a sequencer for audio-visual artists, designed to enable the creation of interactive shows, museum installations, intermedia digital artworks, interactive music and more in an intuitive user interface. Faust can be used to [create advanced audio processes](https://ossia.io/score/about.html). A demo video of the Faust integration can be [seen here](https://www.youtube.com/watch?time_continue=1&v=yvTjJMrFxR0&feature=emb_logo).

### [patchtogether.live](https://patchtogether.live)

<div><a href="https://patchtogether.live/docs/modules"><img width="45%" class="mx-auto d-block" src="img/patchtogether-live.jpg" alt="The card of the Faust filter module in the patchtogether.live module catalog: its description, its I/O diagram with audio and cutoff and resonance CV inputs, and its parameters"></a> </div>

[patchtogether.live](https://patchtogether.live) by [2600hz-oscillator](https://github.com/2600hz-oscillator) (AGPL-3.0, [source](https://github.com/2600hz-oscillator/patchtogether.live)) is a multiplayer modular synthesizer in the browser, with about 125 audio modules and 69 video modules (WebGL2) linked by a control-voltage bridge. Several players edit the same patch at once, shared in real time with Yjs, while each browser renders the sound locally with Web Audio. Its core audio modules are written in Faust (`packages/dsp/src/*.dsp`): a virtual-analog VCO with hard sync, a pingable stereo state-variable filter, ADSR, VCA, an equal-power panner, a bitcrusher, a reverb, a 16-preset drum voice, a formant "cat voice" and an 8-channel mixer with EQ, compressor and sends. They are compiled to WebAssembly AudioWorklets with faustwasm; the modules that need clocks or schedulers are hand-written in TypeScript.

### Peter Salomonsen

[Peter Salomonsen](https://petersalomonsen.com) makes music as code in the browser: WebAssembly Music, his live-coding environment, and pieces composed or remastered with it.

#### [Internet of Sounds 2026 performance](https://github.com/petersalomonsen/internet-of-sounds-2026-performance)

<div><a href="https://github.com/petersalomonsen/internet-of-sounds-2026-performance"><img width="55%" class="mx-auto d-block" src="img/internet-of-sounds-2026.jpg" alt="Peter Salomonsen on stage at IS2 2026 beside a large screen showing the WebAssembly Music editor with code, a 3D keyboard and the agent chat panel"></a> </div>

A piece by [Peter Salomonsen](https://github.com/petersalomonsen), composed on stage at the Internet of Sounds 2026 conference in Cannes with [WebAssembly Music](#webassembly-music), where the notes, the arrangement and the instruments are all code that compiles to WebAssembly in the page ([video](https://youtu.be/KmjlzGetLDo)). It started from an empty part at 90 BPM: takes played on a MIDI keyboard, and prompts to the studio agent of the browser DAW, which built the structure around them. Two more prompts after the show arranged the sections into a song of 74 bars. The piece received the Best Music Award of the 2026 IEEE International Workshop on the Musical Metaverse. Its instruments are written in Faust: physical models of waveguide strings, piano, flute, choir, brass and drums, first written in AssemblyScript and ported to Faust for this piece, each port compared sample by sample with its original.

#### [Sonic Dreams: synth remaster](https://github.com/petersalomonsen/amigamodsmastering)

[Sonic Dreams: synth remaster](https://github.com/petersalomonsen/amigamodsmastering) by [Peter Salomonsen](https://petersalomonsen.com) (all rights reserved, [source](https://github.com/petersalomonsen/amigamodsmastering)) replays _Sonic Dreams_, a ProTracker module he wrote on the Amiga in 1991 for Pure Metal Coders' _Designer Intro_, exactly as written, but with every 8-bit sample replaced by a synthesized instrument running at the full output rate in [WebAssembly Music](#webassembly-music). The ProTracker replayer still runs every row and effect, and hands each note, pitch and volume to a synth voice instead of to the Amiga's sound chip; no sample data goes into the synth. Two parts are written in Faust and transpiled to AssemblyScript with `faust2as`: the piano, a stiff-string waveguide with a hammer and a body (`mpiano.dsp`, from his Marble Madness remake, with a loss filter added to the string loop), and the Zita reverb of the mix (`amigaroom.dsp`).

#### [The Lost Amiga Tunes](https://github.com/petersalomonsen/lost-amiga-tunes)

<div><a href="https://github.com/petersalomonsen/lost-amiga-tunes"><img width="60%" class="mx-auto d-block" src="img/lost-amiga-tunes.jpg" alt="The track Bølger mot klippen open in WebAssembly Music: its samples and ProTracker patterns as code on the left, the mix with the Faust stereo, exciter and room effects on the right"></a> </div>

[The Lost Amiga Tunes](https://distrokid.com/hyperfollow/petersalomonsen/the-lost-amiga-tunes) by [Peter Salomonsen](https://petersalomonsen.com) (code MIT, music all rights reserved, [source](https://github.com/petersalomonsen/lost-amiga-tunes)) is an album released in December 2026: eleven ProTracker modules written on the Amiga in the early 1990s, most of them for _Gravity Warrior_, a game that was never released. Each track is the original module data as code, played by a ProTracker engine compiled to WebAssembly, and the album can be [played and edited live](https://webassemblymusic.pages.dev/?gitrepo=lost-amiga-tunes&remote=https://webassemblymusic.pages.dev/gitproxy/github.com/petersalomonsen/lost-amiga-tunes.git) in the browser. Every mix goes through three Faust effects transpiled to AssemblyScript: `amigastereo.dsp` narrows the hard left and right panning of the Amiga, `amigaair.dsp` is a harmonic exciter that gives the 8-bit samples a synthesized top end, and `amigaroom.dsp` adds a room with the Zita-Rev1 reverb.

#### [WebAssembly Music](https://webassemblymusic.pages.dev/)

<div><a href="https://github.com/petersalomonsen/javascriptmusic"><img width="60%" class="mx-auto d-block" src="img/javascriptmusic.jpg" alt="WebAssembly Music in the browser: a Faust organ program in the editor, and the studio agent's conversation that wrote it"></a> </div>

[WebAssembly Music](https://github.com/petersalomonsen/javascriptmusic) by [Peter Salomonsen](https://petersalomonsen.com) (GPL-3.0) is a live-coding environment for music that runs entirely in the browser, synthesizing in WebAssembly with instruments written in AssemblyScript. Instruments can also be written in Faust: `faust2as` turns Faust physical models into AssemblyScript voices for its MIDI synthesizer, from the C output of the Faust compiler, and in the browser the app transpiles Faust code to AssemblyScript with faust-rs compiled to WebAssembly. A studio agent can author Faust instruments from a sentence and fold them into a song, and projects are git repositories that can be pushed to GitHub. The [IFC 2026](https://webassemblymusic.pages.dev/?gitrepo=ifc2026-faust2as.gitfactory.testnet) talk projects load directly in the app.

### [phausto](https://github.com/lucretiomsp/phausto)

<div><a href="https://github.com/lucretiomsp/phausto"><img width="45%" class="mx-auto d-block" src="img/pharo.png"></a> </div>

[Pharo](https://pharo.org) is a pure object-oriented programming language and a powerful environment, focused on simplicity and immediate feedback (think IDE and OS rolled into one). Phausto allows to use Faust inside Pharo.

### [piezo](https://synth.esse.dev)

<div><a href="https://synth.esse.dev"><img width="60%" class="mx-auto d-block" src="img/piezo.jpg" alt="A patch in piezo: modules on the canvas, cables colored by signal, the module catalog on the left"></a> </div>

[piezo](https://synth.esse.dev) by [Simone Salerno](https://esse.dev/) (MIT, [source](https://github.com/essedev/piezo)) is a modular synthesizer in the browser that a coding agent plays with you over MCP: asked for the music of a video or a loop for a game, the agent writes songs and patches as notes, tracks and curves, timed to the cuts, and changes only what you ask. Patches of 50 modules on an endless canvas make 32 ready voices, and songs of up to 16 tracks export as WAV, FLAC, stems or seamless loops. Its audio engine is C++ and 41 Faust modules (`engine/modules/*.dsp`: oscillators, filters, delay, chorus, compressor, drums...), built on the Faust libraries and compiled to a single WebAssembly file that runs in an AudioWorklet in the page and with wasmtime on the server, so a song renders to the same samples in both.

### [ProtoFaust](https://github.com/mzuther/ProtoFaust)

<div><a href="https://github.com/mzuther/ProtoFaust"><img width="35%" class="mx-auto d-block" src="img/protofaust.png" alt="The ProtoFaust module in VCV Rack, with its inputs, outputs, knobs and switches"></a> </div>

[ProtoFaust](https://github.com/mzuther/ProtoFaust) by [Martin Zuther](http://www.mzuther.de) (GPL-3.0) is a module for DSP prototyping in Faust in [VCV Rack](https://vcvrack.com). The module's DSP is the Faust program `src/faust/main.dsp`, by default a three-oscillator synthesizer with a resonant filter: editing it and rebuilding the module turns it into a new one.

### [Pulsar](https://ronreiter.github.io/pulsar/)

<div><a href="https://github.com/ronreiter/pulsar"><img width="60%" class="mx-auto d-block" src="img/pulsar.jpg" alt="Pulsar Studio: a song's code on the left, an arrangement view on the right"></a> </div>

[Pulsar](https://github.com/ronreiter/pulsar) by Ron Reiter (GPL-3.0) is "electronic music as code, built for AI": a small music language, a synthesis engine and a mix report on loudness, tonal balance, energy and masking, so that an AI model can write a song, render it, read the report and revise it. Its voices, effects and mastering chain are written in Faust and compiled to native code through [DawDreamer](#dawdreamer). Pulsar Studio, a macOS application, shows the code beside an arrangement.

### [Pure Language](https://agraef.github.io/pure-lang/)

<a href="https://agraef.github.io/pure-lang/"><img width="60%" class="mx-auto d-block" src="img/pure.jpg" alt="Card image cap"></a>

Pure is a modern-style functional programming language based on term rewriting. It offers equational definitions with pattern matching, full symbolic rewriting capabilities, dynamic typing, eager and lazy evaluation, lexical closures, built-in list and matrix support and an easy-to-use C interface. The interpreter uses LLVM as a backend to JIT-compile Pure programs to fast native code. It has been created by Albert Gräf.

[pd-faust](https://github.com/agraef/pure-lang/wiki/Addons#pd-faust) is a collection of Pd objects written using pd-pure which lets you run Faust programs inside Pd. It combines the functionality of pure-faust and faust2pd in a single package, and also features dynamic reloading of Faust plugins, automatic generation of controller GUIs and MIDI/OSC controller mappings, as well as OSC-based controller automation. It thus provides a complete solution for interactively developing Faust dsps in Pd.

### [Rack](https://github.com/CptCaptain/rack)

[Rack](https://github.com/CptCaptain/rack) by CptCaptain (MIT) is a modular synthesizer in the browser where every module is a Faust program. The page compiles each one with faustwasm into an AudioWorklet, and a cable is a Web Audio connection between two worklets. It comes with 53 modules, from oscillators, filters and envelopes to sequencers, a sampler and a drum grid, and its four-voice polyphony spreads along the cables: every module behind the Poly Keyboard runs once per voice. An editor in the page changes a module's Faust code while it plays, or adds a new module, which is two files: a `.dsp` whose inputs and outputs are the jacks, and a JSON description. The site is static files, with no bundler and no backend, and its interface is in German.

### [Sardine](https://sardine.raphaelforment.fr/)

<div><a href="https://sardine.raphaelforment.fr/"><img width="40%" class="mx-auto d-block" src="img/sardine.png"></a> </div>

Sardine is a free/open-source software for Python 3.10+. It turns Python into a musical instrument. You can play it alone or with your friends. With Sardine you can:

- Play synthesizers and audio samples using SuperCollider.
- Control synthesizers through MIDI/OSC messages.
- Interconnect audio/video softwares and/or sound engines.
- Play collaboratively with your friends.
- Extend your musical environment using any Python package.

Faust written DSP [can be used](https://sardine.raphaelforment.fr/configuration/midi_instrument.html?highlight=faust#mapping-example-faust-synthesizer) in Sardine.

### [Satori](https://github.com/cephasteom/Satori)

<div><a href="https://satori.cephasteom.co.uk"><img width="60%" class="mx-auto d-block" src="img/satori.jpg" alt="The Satori editor with a pattern of breakbeat samples, beside its console listing the sample banks"></a> </div>

[Satori](https://github.com/cephasteom/Satori) by [Cephas Teom](https://cephasteom.co.uk) ([source](https://github.com/cephasteom/Satori)) is a live coding language for pattern interference, the successor of his Zen: timing is fully flexible, and parameters of any musical layer can control or transform those of any other. The language, the editor and the synthesis engine, Oto, can also be used as separate modules, and a fork exploring partitioned quantum cellular automata runs at [satori.cephasteom.co.uk](https://satori.cephasteom.co.uk). Oto plays the instruments of his [ct-synths](https://github.com/cephasteom/CTSynths) library, built with RNBO and with Faust: the FM synthesizer, pad, Karplus-Strong string, noise resonator, kick, snare, hi-hat, distortion and tape effects are `.dsp` files compiled to WebAssembly and loaded in the page with `@grame/faustwasm`.

### [SC-HOA](https://github.com/florian-grond/SC-HOA)

<div><a href="https://github.com/florian-grond/SC-HOA"><img width="55%" class="mx-auto d-block" src="img/sc-hoa.jpg" alt="Pyramid of the 36 spherical harmonics up to order 5 handled by SC-HOA, numbered 0 to 35"></a> </div>

[SC-HOA](https://github.com/florian-grond/SC-HOA) by [Florian Grond](http://www.grond.at) (GPL-3.0) is a library of classes to encode, transform and decode higher-order Ambisonics in [SuperCollider](https://supercollider.github.io), up to order 5. It is built on the HOAUGens of [sc3-plugins](#supercollider-sc3-plugins), compiled from the Faust code of Pierre Lecomte's [ambitools](https://github.com/sekisushai/ambitools); its frontend classes select the right low-level UGen for the chosen order. It was developed at CIRMMT and includes soundfield recordings made with an Eigenmike.

### [SHCdyna](https://www.lisilog.com/en/shcdyna-en/)

<div><a href="https://www.lisilog.com/en/shcdyna-en/"><img width="60%" class="mx-auto d-block" src="img/shcdyna.jpg"></a> </div>

SHCdyna is a dynamic and interactive application for musical performance. It allows compiling and executing code in the Faust programming language dynamically, interacting with motion sensors, and creating custom tactile user interfaces. The application uses the [Interp backend](https://faustdoc.grame.fr/manual/embedding/#using-libfaust-with-the-interpreter-backend) to be deployed on iOS, where JIT compilation is forbidden by Apple. All [SmartFaust](#smartfaust) applications are available in the application, and new ones can be developed in [Faust IDE](https://faustide.grame.fr) (for instance) and then installed in the application.

### [Snd-RT](https://github.com/kmatheussen/snd-rt)

<a href="https://github.com/kmatheussen/snd-rt"><img class="mx-auto d-block" src="img/sndrt.jpg" alt="Card image cap"></a>

Snd-RT is the realtime extension for the sound editor SND and consists of two parts:

- the RT Engine - An engine for doing realtime signal processing.
- the RT Compiler - A compiler for a scheme-like programming language to generate realtime-safe code understood by the RT Engine.

### [SuperCollider sc3-plugins](https://supercollider.github.io/sc3-plugins/)

<div><a href="https://github.com/supercollider/sc3-plugins/tree/main/source/DEINDUGens"><img width="60%" class="mx-auto d-block" src="img/sc3-plugins.jpg" alt="Block diagram of the Greyhole reverb, drawn by the Faust compiler: three diffusers in series and two modulated feedback delay lines"></a> </div>

[sc3-plugins](https://github.com/supercollider/sc3-plugins), the community collection of unit generators for [SuperCollider](https://supercollider.github.io), contains UGens generated by Faust with its SuperCollider architecture file. The JPverb and Greyhole reverbs (`DEINDUGens`) are compiled from Faust programs kept next to the generated C++. The `HOAUGens`, not built by default, are a set of higher-order Ambisonics UGens generated from Faust: encoders, decoders (including binaural), rotators, beamformers, mirrors and format converters, up to order 10.

### [TD-Faust](https://github.com/DBraun/TD-Faust/)

<a href="https://github.com/DBraun/TD-Faust/"><img width="60%" class="mx-auto d-block" src="img/touchdesigner.png"></a>

TD-Faust by [David Braun](https://dirt.design) (GPL-2.0 or later) brings Faust into [TouchDesigner](https://derivative.ca) as a Faust CHOP, a C++ operator for Windows and macOS. Faust code written in a DAT is compiled just in time by libfaust with its LLVM backend, and the sliders and buttons of the program become TouchDesigner custom parameters and the widgets of an automatically built interface. The operator handles up to 16384 input and output channels, MIDI from CHOPs or hardware, polyphony with per-voice control, and WAV files through `soundfile`. The script `faust2td.py` also turns a single `.dsp` file, such as the included `reverb.dsp`, into a dedicated compiled CHOP. A [demo video](https://www.youtube.com/watch?v=0qi2lp_TgE0) shows Faust coding inside TouchDesigner.

### [Teasynth](https://github.com/pac-dev/Teasynth)

<div><a href="https://github.com/pac-dev/Teasynth/"><img width="60%" class="mx-auto d-block" src="img/Teasynth.png"></a> </div>

Teasynth is a tool to make music with code in Javascript, [Faust](https://faust.grame.fr/) and [Sporth](https://paulbatchelor.github.io/proj/sporth.html). There are two main ways of using it:

- The **web editor** runs in the browser and provides an instant composition environment.
- The **command line interface** can render music to audio files, serve the editor locally, and bundle music code.

### [TR8CK](https://github.com/bigmistqke/tr8ck)

<div><a href="https://github.com/bigmistqke/tr8ck"><img width="50%" class="mx-auto d-block" src="img/TR8CK.apng"></a>  </div>

TR8CK by [bigmistqke](https://github.com/bigmistqke) (no license stated) is an experimental tracker and DAW that runs in the browser, with an interface written in [SolidJS](https://www.solidjs.com): patterns are arranged into compositions, and each track plays a sampler or a synthesizer written in Faust. Synths and effects are Faust code typed in a CodeMirror editor with Faust highlighting and compiled in the page by libfaust in WebAssembly through [faust2webaudio](https://github.com/grame-cncm/faust2webaudio); their sliders become editable parameters. The built-in effects, dragged into a track's or an instrument's chain, include a fuzz, a smooth delay, a pitch shifter (`ef.transpose`, also used by the sampler), a Korg 35 low-pass filter (`ve.korg35LPF`) and the freeverb, crybaby, Zita reverb, phaser and flanger demos of the Faust libraries.

### [VCV Prototype](https://github.com/VCVRack/VCV-Prototype)

<div><a href="https://github.com/VCVRack/VCV-Prototype"><img width="25%" class="mx-auto d-block" src="img/vcv-prototype.jpg" alt="VCV Prototype module panel running rainbow.dsp with Faust, with six lights, knobs, switches, inputs and outputs"></a> </div>

[VCV Prototype](https://github.com/VCVRack/VCV-Prototype) is the official scripting module of [VCV Rack](https://vcvrack.com): a panel with six inputs, outputs, knobs, lights and switches whose behavior is given by a script in JavaScript, Lua, Vult, Pure Data, SuperCollider or Faust. The Faust engine, contributed by GRAME, embeds libfaust with its interpreter backend: a `.dsp` file loaded in the module and edited in an external editor is recompiled each time it is saved. Metadata such as `[knob:N]`, `[switch:N]` or `[light_red:N]` connect the program's sliders, buttons and bargraphs to the panel, and a `rack.lib` library helps convert control voltages.

### [Verdandi](https://eugenschott.de/verdandi/)

<div><a href="https://eugenschott.de/verdandi/"><img width="45%" class="mx-auto d-block" src="img/verdandi.jpg" alt="The norns device drawn by Verdandi: its screen, keys K1 to K3, encoders E1 to E3, output fader and view buttons"></a> </div>

[Verdandi](https://eugenschott.de/verdandi/) (GPL-3.0, [source](https://github.com/ha1dcre/verdandi)) is an unofficial port of [norns](#norns) to macOS: the community's norns scripts, engines, softcut and the maiden editor run unchanged in a window that shows the device, as a standalone app and as an AUv3 plugin in a DAW track, with virtual or real grids, arcs and MIDI devices, and a builder that makes scripts from blocks without Lua. Like norns, its audio system, crone, runs Faust programs in the mixer: the EQ section, the stereo compressor and the Zita-Rev1 reverb.

### [Weft Loom](https://weftloom.dev)

<div><a href="https://weftloom.dev"><img width="60%" class="mx-auto d-block" src="img/weftloom.jpg" alt="The Weft Loom window while a song plays: the sounds on the left, the song laid out bar by bar and a drum grid in the middle, the song's Strudel code on the right"></a> </div>

[Weft Loom](https://weftloom.dev) by [Ante Laća](https://github.com/alaca) (AGPL-3.0, [source](https://github.com/alaca/weft-loom)) is a free desktop app for making music with [Strudel](https://strudel.cc). Every pattern of a song is shown twice, as controls and as Strudel code: step grids for drums, piano rolls for notes and a knob for every number in the code, which the controls read and rewrite. A song panel lays the patterns out bar by bar, scenes play a song live, a mixer and several export formats come with it, and in a jam two people work on one song, each on their own machine. The plugins that come with the app are written in Faust: nine `.dsp` files (pluck, epiano, ladder, mallets, hall, flanger, wah, tape and shift) compiled ahead of time into WebAssembly modules with the `faust2wasm` script of faustwasm. A plugin sound is played with `s("name")`, a plugin effect is put on a pattern with `.fx("name")`, and each slider of the Faust code is a knob in the app.

### [Wiggle Room](https://github.com/timini/wiggleroom)

<div><a href="https://github.com/timini/wiggleroom"><img width="80%" class="mx-auto d-block" src="img/wiggleroom.jpg" alt="Panels of eight Wiggle Room modules for VCV Rack: SpaceCello, TheAbyss, ChaosFlute, Matter, ModalBell, Cycloid, ACID9Voice and BigReverb"></a> </div>

[Wiggle Room](https://github.com/timini/wiggleroom) by Tim Richardson is a collection of 45 modules for [VCV Rack 2](https://vcvrack.com) (GPL-3.0), many of them with their DSP written in Faust: physical models (a chaotic flute, a struck metal bar, a waterphone-inspired percussion, a bowed string coupled to a spring reverb after the Yaybahar, a choir, a Karplus-Strong string), filters and effects (Zita-Rev1 reverb, wavefolder, ladder filter, tape echo, BBD string ensemble, spectral resonator) and synthesizer voices (a TB-303-inspired voice, a 12-voice analog drum machine, chaotic oscillators), next to sequencers and utilities. Pre-generated headers let the modules build without Faust, and tests render the Faust output.

## Games, engines and XR

Game engines, games, retro consoles and virtual or mixed reality.

### [AquaSynth](https://github.com/GameCult/AquaSynth)

<div><a href="https://github.com/GameCult/AquaSynth"><img width="30%" class="mx-auto d-block" src="img/aquasynth.png" alt="The AquaSynth icon: a goldfish wearing headphones in an aquarium"></a> </div>

[AquaSynth](https://github.com/GameCult/AquaSynth) is the open-source sound engine of the [GameCult](https://gamecult.org) studio, meant to be the audio engine of its science-fiction game Aetheria. Sounds are written as patches in `.aqua`, a terse text language, parsed by a C# library into a patch graph and emitted as Faust source code: oscillators, envelopes, SFXR-style sound effects, FM, subtractive and additive voices, drums and layered patches. AquaSynth then owns the whole Faust toolchain: it validates the generated code with the Faust compiler, compiles it with the C#, WebAssembly or native backends, or live with `libfaust`, and records each compiled product with a manifest of its parameters and buses, for the engine to host and schedule. Its current work uses compiled Faust speech controls in a speech-learning harness, where synth automation is fitted to rendered speech references.

### [BeatBoxed](https://madmooneyham.github.io/BeatBoxed/)

<div><a href="https://madmooneyham.github.io/BeatBoxed/"><img width="60%" class="mx-auto d-block" src="img/beatboxed.jpg" alt="BeatBoxed during a track: a note highway rising toward a sun, above a drawn FM-1 keyboard whose lit keys show where the next notes land, with the score, the combo and the fullness gauge"></a> </div>

[BeatBoxed](https://madmooneyham.github.io/BeatBoxed/) by [David Mooneyham](https://github.com/MadMooneyham) (GPL-3.0, [source](https://github.com/MadMooneyham/BeatBoxed)) is a rhythm game in the browser, played on an M-VAVE FM-1 keyboard turned into a controller by its own firmware, or on the computer keyboard. The notes played are the melody itself, and the music fills out with more layers and space when the player plays well, on tracks from piano to drum & bass and on classics arranged from public-domain scores. Its synths and effects are written in Faust, compiled to C and then to WebAssembly: an analogue-style voice with a virtual-analog ladder filter (`voice.dsp`), a JP-8000 style supersaw (`super.dsp`), a Juno-106 style pad (`juno.dsp`), Zita-Rev1 halls and rooms from `reverbs.lib`, a tape delay, a BBD chorus, a Dimension D style widener and a master glue compressor.

### [bevy-faust-seedling](https://github.com/il0vemilktea/bevy-faust)

[bevy-faust-seedling](https://github.com/il0vemilktea/bevy-faust) by [erika milktea](https://github.com/il0vemilktea) (Apache-2.0) brings DSP nodes written in Faust to the [Bevy](https://bevy.org) game engine. The Faust code is compiled to a Rust struct by `faust-build` in the `build.rs` of the game, a macro generates the types that integrate it into the [Firewheel](https://github.com/BillyDM/firewheel) audio engine through `bevy_seedling`, and the node is then spawned, and its parameters changed, from Bevy's entity component system. The demo plays the rain example of the Faust documentation, and a second crate works with the stock `bevy_audio` engine.

### [Dungeon of the Mecard](https://jempasam.github.io/sequence_roguelike/)

<div><a href="https://jempasam.github.io/sequence_roguelike/"><img width="60%" class="mx-auto d-block" src="img/sequence-roguelike.jpg" alt="Dungeon of the Mecard showing the cave route, encounter icons and an elite encounter tooltip"></a> </div>

[Dungeon of the Mecard](https://jempasam.github.io/sequence_roguelike/) by [Sam (Jempasam)](https://github.com/Jempasam) ([source](https://github.com/Jempasam/sequence_roguelike)) is a real-time roguelike playable in the browser or on the desktop. Its source repository, `sequence_roguelike`, contains Faust programs for game sounds such as card plays, impacts and encounter cues. The build renders those programs to WAV assets used by the game.

### [f3-recomp](https://github.com/ansxor/f3-recomp)

<div><a href="https://github.com/ansxor/f3-recomp"><img width="50%" class="mx-auto d-block" src="img/f3-recomp.jpg" alt="The player select screen of Land Maker, running natively in the f3-recomp runtime"></a> </div>

[f3-recomp](https://github.com/ansxor/f3-recomp) by [answer](https://darien.rs) is a static recompiler that turns Taito F3 arcade games into native C, with a modern runtime to play them; Land Maker is its first target. The runtime emulates the games' sound system, an Ensoniq design, at a high level, and the effect programs of its ES5510 signal processor are rewritten in Faust: reverb, hall, chorus, echo, overdrive and DC blocker are `.dsp` files built on a shared `es5510.lib`, compiled to Rust with an architecture file of the project.

### [faust64](https://github.com/Mehdalon/faust64)

[faust64](https://github.com/Mehdalon/faust64) compiles Faust programs for old game hardware. On the Nintendo 64 (`faust2n64`), the GameCube and Wii (`faust2gc`) and MS-DOS with a Sound Blaster 16 (`faust2dos`), the DSP runs live, and on the N64 and under DOS every Faust control becomes an on-screen fader, played with the controller or the keyboard. For the ZX Spectrum (`faust2zx`) and the Game Boy (`faust2gb`), the sound is rendered on the computer and played back by small hand-written players, through the Spectrum's 1-bit speaker or the Game Boy's master volume register; on the Game Boy, a second Faust program can draw the pictures. Ready-built ROMs are included. A companion project, [faust-beyond-audio](https://github.com/Mehdalon/faust-beyond-audio), uses Faust programs to generate pictures, terrain, creatures and fonts.

### Godot

Faust in the [Godot](https://godotengine.org) game engine.

#### [Faust2Godot](https://github.com/grame-cncm/Faust2Godot)

<div><a href="https://github.com/grame-cncm/Faust2Godot"><img width="30%" class="mx-auto d-block" src="img/faust2godot.jpg" alt="Godot inspector of an AudioStreamPlayer3D whose stream is a Faust DSP, with Frequency, Gate and Volume controls"></a> </div>

`faust2godot` is a command-line tool, distributed with Faust under `tools/faust2appls`, that converts a `.dsp` file into a ready-to-use Godot project: a statically compiled counterpart to [FaustGodot](#faustgodot) above, trading in-editor live editing for compiled performance. It supports polyphonic instruments (`-nvoices`) wired to MIDI, and effect chains (`-effect`) driven by MIDI or OSC, on Linux, macOS and Windows.

#### [FaustGodot](https://github.com/grame-cncm/FaustGodot)

A GDExtension that adds Faust as a live script type inside the Godot editor: DSP scripts are written and edited directly in Godot's script editor, with syntax highlighting, and JIT-compiled through Faust's LLVM backend. A Faust script can back an `AudioStreamPlayer` (as an `AudioStreamFaust` generator) or an `AudioEffect` (as an `AudioEffectFaust`), with parameters editable live from the editor or from other scripts, and MIDI support through a dedicated `MidiHandlerFaust` node. It targets real-time audio inside a game, not gameplay logic. See also [Faust2Godot](#faust2godot) below, its ahead-of-time-compiled counterpart.

### [Kiln](https://github.com/ALH477/kiln)

<div><a href="https://github.com/ALH477/kiln"><img width="35%" class="mx-auto d-block" src="img/kiln.jpg" alt="Kiln engine test scene on the Nintendo 64: two lit red and green cubes with fog and a HUD panel reading lights 2, fog on"></a> </div>

[Kiln](https://github.com/ALH477/kiln) by [Asher](https://demod.ltd) (MIT) is a Nix build system for Nintendo 64, Analogue 3D and ModRetro M64 software, with a pinned MIPS cross toolchain, libdragon and the Ares emulator. Its Faust bridge compiles a `.dsp` into a live voice for the console's VR4300 processor, mixed with the RSP mixer, or renders it offline into a VADPCM instrument. Its checks enforce the console's limits at build time: they fail when a Faust voice calls a libm function such as `tanhf` or `powf`, pointing to `ba.tabulate`, when a double-precision instruction reaches the ROM, or when a baked instrument is silent or clips.

### [MaxDoF](https://github.com/cortl0/MaxDoF)

<div><a href="https://github.com/cortl0/MaxDoF"><img width="60%" class="mx-auto d-block" src="img/maxdof.jpg" alt="MaxDoF in-game view: a checkered tunnel seen in first person, with the frame rate, position, direction and velocity readouts on the left"></a> </div>

[MaxDoF](https://github.com/cortl0/MaxDoF) by [Ilya Shishkin](https://github.com/cortl0) (AGPL-3.0) is a first-person space shooter with six degrees of freedom and realistic physics, built on Jolt Physics and OGRE-Next, with releases for Windows and Linux. Every sound of the game is synthesized in Faust, with no samples: five `.dsp` files model the thruster gas jet with its valve click, explosions, the launch tick, struck metal barrels (a bank of `fi.resonbp` modes) and a generative 124 BPM soundtrack. CMake compiles them to C++ classes at build time, and the game plays them as voices spatialized by its own binaural HRTF renderer.

### [pbrAudioShaders](https://github.com/Malcom3D/pbrAudioShaders)

[pbrAudioShaders](https://github.com/Malcom3D/pbrAudioShaders) by [Malcom3D](https://github.com/Malcom3D) (GPL-3.0-or-later) explores sound for rigid-body simulations, including impacts, scraping and sliding. It uses Faust’s physical-modeling tools to derive modal models from 3D meshes and integrates Faust DSP into its C++ sound renderer.

### [shipwright-audio](https://pypi.org/project/shipwright-audio/)

[shipwright-audio](https://pypi.org/project/shipwright-audio/) by [Robert Braun](https://github.com/dinger086) (MIT, [source](https://github.com/dinger086/shipwright-audio)) is a command-line tool, published on PyPI, that renders the sound of a game or an app from code. Each sound is a small Python function: either NumPy samples for a sound effect, or a score of MIDI and audio tracks with sends, returns, sidechain ducking and master effects, which `shipwright build` renders offline to WAV, OGG, FLAC or MP3, with stems and loudness normalization. The engine is [DawDreamer](#dawdreamer), and Faust plays two roles in it: the built-in instruments (`pluck`, from `pm.ks`, `saw_lead`, `soft_pad` and `sub_bass`) are polyphonic Faust programs following the `freq`/`gain`/`gate` convention, compiled by DawDreamer's Faust processor, and every track, return-bus and master effect is a Faust string, among them a reverb built on `re.stereo_freeverb`. Users can write their own instruments in Faust too, next to SoundFont, VST and Python ones.

### [SynthSpace](https://synthspace.rocks)

<a href="https://synthspace.rocks"><img width="60%" class="mx-auto d-block" src="img/synthspace.png"></a>

Synthspace is the ultimate virtual synthesizer. It combines the familiarity of real instruments with the possibilities of virtual worlds. Nodes for Synthspace [can be developed in Faust](https://github.com/brightlightrx/synthspace-audio-layer).

### [The Theremin, Reborn in Mixed Reality](https://www.meta.com/fr-fr/experiences/theremin/29752287957695971/)

<div><a href="https://www.meta.com/fr-fr/experiences/theremin/29752287957695971/"><img width="60%" class="mx-auto d-block" src="img/theremin.jpg"></a> </div>

Put on your headset, flip the switch, and play. A real instrument floats before you — responsive, expressive, and endlessly tunable. Adjust with intuitive knobs. Turn knobs from a distance: point your controller, pull the trigger, then turn your controller or pull out radially and orbit for more precision. The audio is synthesized using Faust via [faust2unity](https://github.com/grame-cncm/faust/tree/master-dev/architecture/unity). It is by the author of [musicality.computer](#musicalitycomputer).

## Developer tools and integrations

Compilers, architectures, bindings, IDE extensions, frameworks and DSP libraries for developers.

### [alembic](https://github.com/nomos-studio/alembic)

[alembic](https://github.com/nomos-studio/alembic) by [nomos-studio](https://github.com/nomos-studio) (EPL-2.0, as its README states) is a Clojure language for writing DSP signal graphs, part of the nomos-studio live-coding platform. A patch is plain Clojure data, built from oscillators, filters and parameters with their ranges, that can be inspected, transformed and saved as EDN, and drawn in a browser. alembic turns it into Faust: it emits the `.dsp` source and calls the `faust` compiler to get a WebAssembly module, which the platform's kairos-grid engine reloads live from a Clojure REPL, a native CLAP plugin built with its own Faust architecture, or C++ to embed. Its examples include a Karplus-Strong string, a shelving EQ, a waveshaper bank and a Ripples-inspired filter.

### [Amati](https://github.com/glocq/Amati)

<a href="https://github.com/glocq/Amati"><img width="70%" class="mx-auto d-block" src="img/amati.png"></a>

Amati is a VST plugin for live-coding effects in the Faust programming language. As of now it only provides basic functionality.

### [Ambisonic Decoder Toolbox](https://bitbucket.org/ambidecodertoolbox/adt.git)

<a href="https://bitbucket.org/ambidecodertoolbox/adt.git"><img class="mx-auto d-block" src="img/ambbox.jpg"></a>

The Ambisonic Decoder Toolbox is a collection of MATLAB and GNU Octave functions for creating Ambisonic Decoders. Currently, it implements: (1) the AllRAD design technique, (2) inversion or mode-matching, (3) truncated mode-matching, constant energy, (4) linear combinations of 2 and 3, and (5) Slepian function basis (EPAD). The DSP code is written in MATLAB and Faust.

### [AudioKit](https://audiokit.io/)

<a href="https://audiokit.io/"><img class="mx-auto d-block" src="img/audiokit.jpg"></a>

[AudioKit](https://audiokit.io/), led by [Aurelius Prochazka](https://github.com/aure) and the AudioKit core team (MIT, [source](https://github.com/AudioKit/AudioKit)), is an audio synthesis, processing and analysis platform for iOS, macOS (including Catalyst) and tvOS apps, distributed as Swift packages. Faust code lives in its [SoundpipeAudioKit](https://github.com/AudioKit/SoundpipeAudioKit) package, which wraps [Paul Batchelor](https://paulbatchelor.github.io)'s Soundpipe C library as Audio Units: ten of its Soundpipe modules are C code generated by Faust from the Faust libraries, among them the Zita reverb (`zitarev.c`), the JC reverb, a phaser, a pitch shifter, a compressor, a vocoder, an auto-wah ported from Guitarix, and band-limited saw, square and triangle oscillators. They back nodes such as `ZitaReverb`, `ChowningReverb`, `Phaser`, `PitchShifter`, `Vibrato`, `Ensemble`, `DynamicRangeCompressor`, `Vocoder`, `AutoWah` and `PWMOscillator`.

### [BetterSPICE](https://bspicesim.com)

<div><a href="https://bspicesim.com"><img width="25%" class="mx-auto d-block" src="img/betterspice.jpg" alt="The Export Faust dialog of BetterSPICE: method (Auto, Linear, Nonlinear, Wave digital), inputs and outputs, pots as live sliders, sample rates, op-amp model and oversampling"></a> </div>

[BetterSPICE](https://bspicesim.com) by [Arwid Vasilev](https://github.com/arwidcool) (AGPL-3.0 with the Commons Clause, [source](https://github.com/arwidcool/BetterSPICE)) is a free circuit simulator written in Rust that runs while you draw, for Windows, macOS, Linux and the [browser](https://app.bspicesim.com), with SPICE analyses checked against ngspice. Since version 1.2, File > Export Faust program (also `bspice export-faust` and an MCP tool) turns an audio circuit into a `.dsp` file, with the pots as sliders: `sos` writes the small-signal transfer at the operating point as a cascade of `fi.tf2s` sections, `dk` keeps the distortion of diodes, transistors and op-amps with a nodal DK state-space model solved by Newton's method at each sample, and `wdf` builds a wave digital filter with `wdmodels.lib`. A `verify-faust` command compares the exported programs with the simulation.

### [bitDSP](https://github.com/rottingsounds/bitDSP-faust)

<div><a href="https://github.com/rottingsounds/bitDSP-faust"><img width="60%" class="mx-auto d-block" src="img/bitdsp.jpg" alt="Hand-drawn bitDSP diagram unfolding a recursive one-bit function over time into a chain of blocks processing three bits in parallel"></a> </div>

[bitDSP](https://github.com/rottingsounds/bitDSP-faust) by Till Bovermann and [Dario Sanfilippo](https://www.dariosanfilippo.com) for the [rottingsounds](http://rottingsounds.org) project (MIT) is a set of Faust library functions to explore the artistic possibilities of bit-based algorithms. It handles 1-bit streams as integers, as bit buses or packed in 32-bit integers, and implements bit operations, delta-sigma modulation and more experimental approaches such as cellular automata, recursive Boolean networks and linear feedback shift registers. The paper _Creative use of bit-stream DSP in Faust_ was presented at the [IFC 2020](https://ifc20.sciencesconf.org/332745/20_BOVERMANN_SANFILIPPO_P_2.pdf).

### [CDP-wasm-suite](https://github.com/cdp-wasm-suite)

<div><a href="https://github.com/cdp-wasm-suite"><img width="55%" class="mx-auto d-block" src="img/cdp-wasm-suite.jpg"></a> </div>

The [legendary CDP](https://www.composersdesktop.com/) - hundreds of esoteric spectral, granular and waveset programs for offline audio processing - ported to run in node.js, as a plug-in, in Ableton Live and [in the browser](https://cdp-wasm-suite.github.io) with a retro node graph interface. Integrates the Faust compiler, for custom DSP development.

### [cordova-plugin-faust](https://gitlab.com/orbe-public/cordova-plugin-faust)

[cordova-plugin-faust](https://gitlab.com/orbe-public/cordova-plugin-faust) by [Orbe](https://gitlab.com/orbe-public) (MIT) is a Cordova plugin that runs Faust programs inside hybrid mobile apps written in JavaScript, for iOS (Android is planned). The app opens an audio session with its sample rate and buffer size, then creates monophonic or polyphonic DSPs from Faust bitcode files (`.fbc`, run by the Faust interpreter), starts and stops them, sets their parameters, sends them notes and sets a global output gain. The plugin ships the Faust architecture files it builds on.

### [DawDreamer](https://github.com/DBraun/DawDreamer/)

<a href="https://github.com/DBraun/DawDreamer/"><img width="80%" class="mx-auto d-block" src="img/dawdreamer.png"></a>

DawDreamer is an audio-processing Python framework supporting core [DAW](https://en.wikipedia.org/wiki/Digital_audio_workstation) features such as audio playback, VST MIDI instruments, VST effects, [Faust](http://faust.grame.fr/), and parameter automation. DawDreamer is written with [JUCE](https://github.com/juce-framework/JUCE), with a user-friendly Python interface thanks to [pybind11](https://github.com/pybind/pybind11). DawDreamer draws from an earlier VSTi audio "renderer", [RenderMan](https://github.com/fedden/RenderMan).

### [dpf-faust-project-template](https://github.com/SpotlightKid/dpf-faust-project-template)

<div><a href="https://github.com/SpotlightKid/dpf-faust-project-template"><img width="50%" class="mx-auto d-block" src="img/dpf-faust-project-template.png"></a>  </div>

[dpf-faust-project-template](https://github.com/SpotlightKid/dpf-faust-project-template) is a [copier](https://github.com/copier-org/copier) project template for DISTRHO Plugin Framework ([DPF](https://github.com/DISTRHO/DPF)) audio effect plugins using FAUST for the implementation of the DSP pipeline.

Using it, a list of project written with Faust developed by [Christopher Arndt](https://github.com/SpotlightKid):

- [Automatic double-tracking](https://github.com/SpotlightKid/adt?tab=readme-ov-file) (ADT) is an analogue recording technique designed to enhance the sound of voices or instruments during the mixing process.
- [CChorus](https://github.com/SpotlightKid/cchorus), a versatile stereo chorus effect.
- [DF JPverb](https://github.com/SpotlightKid/dfjpverb), a lush algorithmic reverb designed to sound great with synthetic sound sources, built with DPF and based on [re.jpverb](https://faustlibraries.grame.fr/libs/reverbs/#rejpverb) from the FAUST standard library.
- [DF Zita Rev1](https://github.com/SpotlightKid/dfzitarev1), a feedback-delay-network reverb plugin built with [DPF](https://github.com/DISTRHO/DPF) and based on a FAUST library demo. Several other projects are developed using the same DPF/FAUST methothodolgy:
- [FAUST filters](https://github.com/SpotlightKid/faustfilters), a collection of virtual-analog filters from the FAUST standard library packaged as multi-format plugins via the DPF
- [SendMixer](https://github.com/SpotlightKid/sendmixer), a stereo channel strip plugin with one master gain and two pre/post-fader sends
- [Stereo Cross Delay](https://github.com/SpotlightKid/stereocrossdelay), a stereo delay plugin with feedback and cross-mixing.
- [Waxman](https://github.com/SpotlightKid/waxman), a virtual guitar pre-amp and tone-stack comprising of a compressor, distortion and equalizer stage.

### [faust2rnaa](https://github.com/tamlyn/faust2rnaa)

[faust2rnaa](https://github.com/tamlyn/faust2rnaa) by [Tamlyn Rhodes](http://tamlyn.org) compiles Faust `.dsp` files into a complete custom node package for [react-native-audio-api](https://github.com/software-mansion/react-native-audio-api), Software Mansion's audio library for React Native, with Expo CNG support. One file gives a package with one node, a directory or a list of files gives one package with several nodes, and the tool is tested in CI against the current version of the library.

### [faust2smartphone](https://github.com/RuolunWeng/faust2smartphone)

<div><a href="https://github.com/RuolunWeng/faust2smartphone"><img width="50%" class="mx-auto d-block" src="img/faust2smartphone.jpg" alt="Hand playing an SHC smartphone instrument interface with A to F scene tabs and a green touch pad"></a> </div>

faust2smartphone is a tool that generates complete iOS and Android mobile audio applications from Faust programs, bridging DSP design and interactive app development. It compiles Faust code into a C++ DSP engine, wraps it in a portable API, and produces edit-ready native projects for Xcode or Android Studio. Its architecture integrates real-time audio, UI control (MIDI/OSC), and smartphone sensors, with a notable “motion mode” enabling gesture-to-sound mapping directly in Faust. It allows rapid prototyping of fully customizable, sensor-aware mobile instruments and applications.

### [FaustCollision](https://github.com/vanderaalle/faustcollision)

[FaustCollision](https://github.com/vanderaalle/faustcollision) by [vanderaalle](https://github.com/vanderaalle) (GPL-3.0) translates SuperCollider SynthDefs into Faust programs, so that SuperCollider can be used as a specification language for any Faust target: embedded boards, plugins or the web. It goes in the opposite direction of `faust2sc`. Each SuperCollider UGen is ported to a Faust function of its `sc.lib` library, from the C++ source of scsynth, and every port has a regression case rendered both by scsynth and by the Faust code, through DawDreamer, and compared sample by sample: most match to 1e-7 or better, and where they cannot, the measured floor and its cause are recorded. The controls of a SynthDef become sliders, with the range of their `ControlSpec`.

### [Faust DSP Testbench](https://github.com/grame-cncm/Faust-DSP-Testbench)

<div><a href="https://github.com/grame-cncm/Faust-DSP-Testbench/"><img width="60%" class="mx-auto d-block" src="https://raw.githubusercontent.com/grame-cncm/Faust-DSP-Testbench/main/screenshot.png"></a> </div>

As a fork of the [DSP-Testbench](https://github.com/AndrewJJ/DSP-Testbench) project, Faust DSP Testbench is designed to help developers using the [JUCE framework](https://juce.com) to analyse their Faust DSP by providing a test harness for code inheriting from `juce::dsp::ProcessorBase`. The harness provides signal sources, routing, analysis and monitoring functions.

### [FaustForge](https://github.com/orlarey/faustforge)

<div><a href="https://github.com/orlarey/faustforge"><img width="60%" class="mx-auto d-block" src="img/faustforge.png" alt="FaustForge's run view: a Faust program's regular interface, its Orbit interface with one point per parameter, and a spectrum display"></a> </div>

[FaustForge](https://github.com/orlarey/faustforge) by Yann Orlarey (MIT) is a web-based environment for prototyping audio applications with Faust, which runs entirely in Docker. A session is a Faust program shown in several views: the source, the block diagram, the generated C++, the task-level parallelism graph, the internal signal graph, and a run view where the program plays with its regular interface or with the Orbit UI, a 2D control space in which each slider is a point whose distance to the center sets its value, next to a spectrum or waveform display and a virtual MIDI keyboard. Programs can be dropped or pasted into the page, or edited with any local tool in a watched workspace, where saving a file recompiles it. FaustForge is also an MCP server: an AI assistant such as Claude Desktop works on the same sessions as the web interface, submitting Faust code, inspecting the generated outputs, playing the program, setting its parameters and reading spectrum snapshots to judge the effect of each change.

### [faust-gen-patches](https://sletz.github.io/faust-gen-patches/web/)

<div><a href="https://sletz.github.io/faust-gen-patches/web/"><img width="45%" class="mx-auto d-block" src="img/faust-gen-patches.jpg" alt="Browser player for Lorenz–Rössler chaos with model controls and signal plots"></a> </div>

[faust-gen-patches](https://sletz.github.io/faust-gen-patches/web/) by [Stéphane Letz](https://github.com/sletz) (MIT for the Faust programs and scripts, [source](https://github.com/sletz/faust-gen-patches)) ports 35 of Max Bruckert’s Max/MSP `gen~` patches to Faust, including reverbs, spatializers and synthesis models. The project compares each port sample by sample against Max’s C++ export. The examples run in Max through `faustgen~` and in the browser as WebAssembly.

### [faust-icc](https://github.com/Dhwaani/In-CarCommunication)

[faust-icc](https://github.com/Dhwaani/In-CarCommunication) by Ashmita Chakraborty (MIT) is a Faust library for in-car communication (ITU-T P.1150), where a microphone near the driver is amplified into the rear loudspeakers and back. The cabin closes the acoustic loop, so the problem is keeping it from howling while giving away as little gain as possible. The library combines a gain ceiling, a cascade of adaptive notches that allocate themselves to the howling frequencies, found by a 32-band filter bank rather than an FFT, and a few Hz of frequency shift to decorrelate the loop. Its demonstration runs in the Faust IDE.

### [FaustLive](https://github.com/grame-cncm/faustlive)

<a href="https://github.com/grame-cncm/faustlive"><img class="mx-auto d-block" src="img/faustlive.jpg" alt="Card image cap"></a>

FaustLive is an advanced self-contained prototyping environment for the Faust programming language with an ultra-short edit-compile-run cycle. Thanks to its fully embedded compilation chain, FaustLive is simple to install and doesn't require any external compiler, development toolchain or SDK to run.

FaustLive is the ideal tool for fast prototyping. Faust programs can be compiled and run on the fly by simple drag and drop. They can even be edited and recompiled while running, without sound interruption. It supports also native applications generation using the Faust online compiler.

FaustLive is based on the Faust library and on LLVM.

​

### [faust-lv2](https://bitbucket.org/agraef/faust-lv2)

<a href="https://bitbucket.org/agraef/faust-lv2"><img width="40%" class="mx-auto d-block" src="img/lv2.jpg" alt="Card image cap"></a>

This project provides an LV2 plugin architecture for the Faust programming language. The package contains the Faust architecture and templates for the needed LV2 manifest (ttl) files, a collection of sample plugins written in Faust, and a generic GNU Makefile as well as a shell script to compile plugins using the architecture.

### [FAUSTmapper](https://github.com/peacheym/FAUSTMapper)

<div><a href="https://github.com/peacheym/FAUSTMapper"><img width="40%" class="mx-auto d-block" src="img/faustmapperposter.png"></a> </div>

[FAUSTmapper](https://mattpeachey.ca/faustmapper/) is a tool for binding popular Digital Musical Intrument (DMI) mapping tools to the FAUST ecosystem. The default action for the FAUSTmapper project is establishing a binding to the [libmapper](https://libmapper.github.io/) project. When the script is run, the entire parameter space of an active FAUST project (with HTTP control enabled) will be discovered. Once discovered, a libmapper signal will be created for each of the parameters identified, including appropriate meta data such as min, max & default values.

The following poster was presented at the [4th Annual International Symposium on the Internet of Sounds](https://internetofsounds.net/is2_2023/) and was awarded the Best Poster Award.

### [faust_min](https://pub.dev/packages/faust_min)

[faust_min](https://github.com/shashankkhare/faust_min) (MIT) is a physical modeling synthesis plugin and sequencing engine for Flutter. It ships more than 50 instruments written in Faust and compiled to C++: guitars, pianos, saxophones and flutes, Indian instruments such as the sitar, sarod, santoor, bansuri, tanpura and tabla, Chinese ones such as the guzheng and erhu, singing bowls and synths. A mixer renders them on a thread pool, with tracks, mute and effects per track, and a sequencer plays plain-text scores written in Western notation, in sargam or in percussion strokes.

### [faust-modular-ui](https://github.com/orlarey/faust-modular-ui)

<div><a href="https://github.com/orlarey/faust-modular-ui"><img width="60%" class="mx-auto d-block" src="img/faust-modular-ui.jpg" alt="Every kind of Faust control on one faust-modular-ui panel: knobs, sliders, a menu, radio buttons, LEDs, bargraphs and a dB meter"></a> </div>

[faust-modular-ui](https://github.com/orlarey/faust-modular-ui) by Yann Orlarey at [GRAME](https://www.grame.fr) (MIT, [npm](https://www.npmjs.com/package/faust-modular-ui)) draws the interface of a Faust program in a web page as the front panel of a hardware module, with the *Modular* look of the Qt applications of Faust and their placement rules, so the same program has the same interface in a page and in an application. It reads the `ui` field of the JSON made by the Faust compiler, handles every Faust control and its metadata (knobs, menus, radio buttons, LEDs, log scales, units, tooltips, meters in dB), and exchanges values with a `@grame/faustwasm` node. It is one dependency-free TypeScript class in a shadow root, a drop-in replacement for `@shren/faust-ui`, tested against the placement of Qt applications on random Faust programs.

### [faustprobe](https://github.com/grame-cncm/faustprobe)

[faustprobe](https://github.com/grame-cncm/faustprobe) by [GRAME](https://www.grame.fr) is an offline probe for Faust programs: it compiles a program, sets its controls from the command line, renders it as a host does (blocks cut at each scheduled control change or note, polyphony as in `poly-dsp.h`), and prints samples, statistics, sweeps, sound descriptors, BS.1770 loudness, frequency responses (refused when the program is not linear and time-invariant), comparisons and timings, with the exit status as the verdict. It exists in three implementations with the same options and output: in [faust-rs](https://github.com/grame-cncm/faust-rs) with Cranelift, in C++ on libfaust and LLVM in the Faust sources ([`tools/faustprobe`](https://github.com/grame-cncm/faust/tree/master-dev/tools/faustprobe)), and in TypeScript on faustwasm ([`@grame/faustprobe`](https://www.npmjs.com/package/@grame/faustprobe) on npm, MIT), which also runs in the browser ([faustprobe-web](https://sletz.github.io/faustprobe-web/), [source](https://github.com/sletz/faustprobe-web), a page that measures, plots and plays a program with no server) and measures for the [Faust agent kit](#faust-agent-kit).

### [FaustPy](https://github.com/marcecj/faust_python)

<a href="https://github.com/marcecj/faust_python"><img class="mx-auto d-block" src="img/python.jpg"></a>

FaustPy is a Python wrapper for Faust. It is implemented using the CFFI and hence creates the wrapper dynamically at run-time.

### [Faust Runner for VS Code](https://github.com/morphoice/vscode-faust-runner)

[Faust Runner](https://github.com/morphoice/vscode-faust-runner) by [Morphoice](https://www.morphoice.com) (MIT), the author of [UNSTABLE](#unstable-polyphonic-synthesizer), is a VS Code extension that compiles, plays and analyzes Faust programs in the bottom panel of the editor. The panel compiles with `libfaust.wasm` and so needs no Faust installation, and it recompiles a `.dsp` file each time it is saved, swapping the AudioWorklet node in place. It has test signals (noise, sine, sweep, impulses, the microphone or any audio file), hardware and on-screen MIDI input, a triggered oscilloscope, and a spectrum analyzer with an input/output overlay and a frequency-response mode. Block diagrams and an optional lint for Faust code written for [HISE](#hise) complete it.

### [Faust Studio](https://plugins.jetbrains.com/plugin/32628-faust-studio)

<div><a href="https://plugins.jetbrains.com/plugin/32628-faust-studio"><img width="60%" class="mx-auto d-block" src="img/faust-studio.jpg" alt="Faust Studio in a JetBrains IDE: the Faust source in the editor, the live panel with the oscilloscope, the spectrogram and the generated controls, and a frequency response in the Faust Analysis panel"></a> </div>

[Faust Studio](https://plugins.jetbrains.com/plugin/32628-faust-studio) by [Lucas Perron](https://gitlab.com/lperron) (Apache-2.0, [source](https://gitlab.com/lperron/faust-extension)) is a plugin for the JetBrains IDEs, IntelliJ IDEA, PyCharm, CLion and the others, published on the JetBrains Marketplace. It adds language support for `.dsp` and `.lib` files, with highlighting, completion, navigation, signature help drawn from the installed Faust libraries, inlay hints, quick fixes and error annotations, and a live panel with an oscilloscope, a spectroscope, a spectrogram, the generated controls, MIDI and a virtual keyboard. Every save recompiles the program, either with the libfaust WebAssembly compiler of faustwasm or with the installed `faust` binary, and runs it in an AudioWorklet, with polyphony when the program declares `nvoices`; an analysis bench measures frequency, impulse, distortion and transfer responses offline, and an export panel calls `faust` for its other backends and for the JUCE plugin and standalone architectures.

### [FaustVST](https://github.com/mikeoliphant/FaustVst)

<div><a href="https://github.com/mikeoliphant/FaustVst"><img width="40%" class="mx-auto d-block" src="img/FaustVST.png"></a> </div>

FaustVst is a VST3 plugin that allows you to dynamically load/compile/edit Faust effects from source dsp files. It is lets you do quick iteration (make a change and reload it nearly instantly), all while running integrated in your DAW. FaustVst uses the faust compiler to create C# code, which is then dynamically compiled into an assembly and run in the plugin.

### [faust-vst](https://github.com/grame-cncm/faust/blob/master-dev/tools/faust2appls/faust2faustvst)

<a href="https://github.com/grame-cncm/faust/blob/master-dev/tools/faust2appls/faust2faustvst"><img width="70%" class="mx-auto d-block" src="img/vst.svg" alt="Card image cap"></a>

faust-vst by [Albert Gräf](https://github.com/agraef) provides a VST plugin architecture for the Faust programming language: the Faust architecture, [faustvst.cpp](https://github.com/grame-cncm/faust/blob/master-dev/architecture/faustvst.cpp), the [faust2faustvst](https://github.com/grame-cncm/faust/blob/master-dev/tools/faust2appls/faust2faustvst) helper script which provides a quick way to compile a plugin, a collection of sample plugins written in Faust, and a generic GNU Makefile for compiling and installing the plugins. Its original repository on Bitbucket is gone ([archived copy](http://web.archive.org/web/20220204210026/https://bitbucket.org/agraef/faust-vst)); the architecture and the script now ship with Faust.

### [FaustWave](https://faustwave.io)

[FaustWave](https://faustwave.io) by [Mani Weber](https://github.com/crafics) is a web platform for instruments, effects and games written in Faust: each one plays on its page in the browser, and the plugins are downloaded as WebCLAP plugins (`.wclap`), built from their Faust patch by [faustwasm-webclap](#faustwasm-webclap), most of them with the `.dsp` file and its presets in the package under `src/`. Its [apps](https://faustwave.io/apps) are games played in the browser whose music is a Faust patch driven by the game, such as Warehouse, a techno night in a club played live by the FaustWave Performer, and the FaustWave Demo, a 3D game across five worlds. FaustWave also offers a [command line tool](https://faustwave.io/cli), published on npm as [`faustwave`](https://www.npmjs.com/package/faustwave) (`faustwave build plugin tremolo.dsp`), and an IDE. The plugins and games below are a few examples from its [plugin catalogue](https://faustwave.io/plugins) and its [games](https://faustwave.io/apps?type=game).

#### [Beat Ledge](https://faustwave.io/apps/beat-ledge)

<div><a href="https://faustwave.io/apps/beat-ledge"><img width="55%" class="mx-auto d-block" src="img/beat-ledge.jpg" alt="The Beat Ledge cover: the runner crouched on a blue ledge over a glowing pink floor, under the title, with level bars along the bottom"></a> </div>

[Beat Ledge](https://faustwave.io/apps/beat-ledge) (CC0) is a 3D jump-and-run played in the browser, where the music is the game: the beat runs at 133 BPM, a jump lasts exactly two beats, and every gate passed adds a layer to the track (hats, a clap, an arpeggio, its octave) up to a fanfare at the finish of each of its three levels. The whole soundtrack is one Faust patch.

#### [Chime Garden](https://faustwave.io/apps/chime-garden)

<div><a href="https://faustwave.io/apps/chime-garden"><img width="55%" class="mx-auto d-block" src="img/chime-garden.jpg" alt="Chime Garden in play: the figure walks into the gate of light, with glowing stones and trees around the garden at dusk"></a> </div>

[Chime Garden](https://faustwave.io/apps/chime-garden) (CC0) is a small 3D walk through a garden at dusk: each of its five sleeping stones wakes when the player reaches it, rings the next tone of a scale, starts to glow and adds a voice to the drone under everything, until the song brought to the heart in the middle makes the whole garden ring. Its sound is one Faust patch, `GLADE.dsp`, played by the world's own events.

#### [Copper Echo](https://faustwave.io/plugins/copper-echo)

<div><a href="https://faustwave.io/plugins/copper-echo"><img width="35%" class="mx-auto d-block" src="img/copper-echo.jpg" alt="The Copper Echo plugin: time, feedback and mix knobs for the repeats, tone, wobble and spread knobs for the tape, and the echoes of a loop drawn as a line"></a> </div>

[Copper Echo](https://faustwave.io/plugins/copper-echo) (CC0) is a warm stereo tape-style echo: a wobbling delay line whose repeats darken as they fade, with time, feedback and mix as big knobs, tone and wobble, stereo spread and an output meter. The whole effect is a Faust patch, played on its page and downloaded as a WebCLAP plugin with its source.

#### [faustwasm-webclap](https://faustwave.io/webclap)

<div><a href="https://faustwave.io/webclap"><img width="60%" class="mx-auto d-block" src="img/faustwasm-webclap.jpg" alt="The Faust Keys example built as a WebCLAP plugin in the browser: a keyboard, then the bright, wave, echo amount and time controls generated from the Faust patch"></a> </div>

[faustwasm-webclap](https://faustwave.io/webclap) by [Mani Weber](https://github.com/crafics) (MIT, [source](https://github.com/crafics/faustwasm-webclap)) turns a Faust patch into a WebCLAP plugin: a single WebAssembly module without imports that speaks CLAP, packed as a `.wclap` file that plays in WebCLAP hosts on the web such as openDAW, and in native CLAP DAWs through a wclap bridge. The patch is compiled by libfaust through [faustwasm](https://github.com/grame-cncm/faustwasm), then merged by a small WebAssembly linker written in TypeScript with a `no_std` Rust adapter that implements the plugin's entry, ports, parameters, state, presets, notes and voices, so a plugin is made in the browser or by the FaustWave CLI with no toolchain. Polyphonic instruments follow faustwasm's poly DSP (`freq`/`gain`/`gate`, voice stealing), Faust's MIDI metadata and transport sync are mapped, soundfiles are carried in the module, and the tests render every case through both the plugin and faustwasm and expect no difference at all.

#### [FaustWave IDE](https://faustwave.io/ide)

<div><a href="https://faustwave.io/ide"><img width="55%" class="mx-auto d-block" src="img/faustwave.png"></a> </div>

<span class="badge badge-success">Commercial</span> [FaustWave IDE](https://www.youtube.com/watch?v=5pvUf7_hBiw) is a local-first audio DSP IDE built around Faust — a visual node graph and raw Faust source side by side, live audio through a shared master bus, a step sequencer, MIDI, a mixer with per-track FX, an on-device knowledge base, and a Hub for sharing patches, libraries and packs.

#### [Lino Drum](https://faustwave.io/plugins/lino-drum)

<div><a href="https://faustwave.io/plugins/lino-drum"><img width="50%" class="mx-auto d-block" src="img/lino-drum.jpg" alt="The Lino Drum plugin with the Four on the Floor preset: the sixteen-step pattern grid for eight drums and the accent, the last second meter, the play, room and out knobs, and the knobs of each drum"></a> </div>

[Lino Drum](https://faustwave.io/plugins/lino-drum) (CC0) is a deep house drum kit with a sequencer of its own: eight drums on sixteen steps with accents, shuffle and presets, in time with the host's tempo and position, also played by the General MIDI keys, with a room, a stereo width and a meter of the last second. It uses no samples: the kick and the snare were rebuilt by spectral modeling from a reference recording, as damped sines and bands of noise that follow the measured envelopes, and the other drums are noise and sines shaped by hand. The whole kit is one Faust patch, with filters of `filters.lib`, `noises.lib` and the `zita_rev1_stereo` room of `reverbs.lib`.

#### [Rosin Strobe](https://faustwave.io/plugins/rosin-strobe)

<div><a href="https://faustwave.io/plugins/rosin-strobe"><img width="55%" class="mx-auto d-block" src="img/rosin-strobe.jpg" alt="The Rosin Strobe cover: the string drawn between the nut and the bridge, the bow across it, and the corner of its motion in slow motion"></a> </div>

[Rosin Strobe](https://faustwave.io/plugins/rosin-strobe) (CC0) is a string that is bowed and plucked, with a stroboscope: its page draws the string swinging in slow motion exactly as the model computes it, the Helmholtz corner running between the bow and the nut. Bow pressure and position, speed, pluck, the size and wood of the body and eleven presets, from Slow Cello to Erhu Glide, shape the tone. The string is a Faust digital waveguide after Julius O. Smith's bowed-string model and the Synthesis ToolKit, with the `bowTable` friction curve of `physmodels.lib`, filters of `filters.lib` and the `zita_rev1_stereo` room of `reverbs.lib`.

#### [Slate Prism](https://faustwave.io/plugins/slate-prism)

<div><a href="https://faustwave.io/plugins/slate-prism"><img width="55%" class="mx-auto d-block" src="img/slate-prism.jpg" alt="The Slate Prism cover: the spectrum after compression and the threshold and gain knobs and gain reduction lines of the bite and air bands"></a> </div>

[Slate Prism](https://faustwave.io/plugins/slate-prism) is a four-band compressor that shows what it does: the spectrum before and after, and the gain reduction of every band as a moving line. The low, body, bite and air bands each have a threshold and a gain; three movable crossovers, a shared ratio, attack and release, a squeeze that pushes all bands at once and a mix for parallel compression complete it. The band split, the four compressors and the analysis are written in Faust.

#### [Songmouth](https://faustwave.io/plugins/songmouth)

<div><a href="https://faustwave.io/plugins/songmouth"><img width="55%" class="mx-auto d-block" src="img/songmouth.jpg" alt="The Songmouth cover: the vocal tract view, from the throat to the lips, next to the name of the plugin"></a> </div>

[Songmouth](https://faustwave.io/plugins/songmouth) (MIT) is a voice played by notes, a mouth that sings and speaks, with a picture of the 44 diameters of its vocal tract that moves as it sings. Two knobs move the tongue and with it the vowel, a constriction rounds the lips or makes a hiss, nasal opens the way through the nose, and tenseness goes from a whisper to a pressed voice. It is built on `pinktrombone.lib`, David Braun's Faust port of Neil Thapen's [Pink Trombone](https://dood.al/pinktrombone/).

### [FaustWorks](https://github.com/grame-cncm/faustworks)

<a href="https://github.com/grame-cncm/faustworks"><img width="50%" class="mx-auto d-block" src="img/faustworks.jpg" alt="Card image cap"></a>

FaustWorks is an IDE (Integrated Development Environment) for the Faust dsp programming language. You must have Faust installed to
be able to use FaustWorks. Platforms supported are Linux and OSX.

### [HISE](http://www.hise.audio)

<div><a href="http://www.hise.audio"><img width="55%" class="mx-auto d-block" src="img/faust_hise.png"></a>  </div>

<span class="badge badge-success">Commercial</span> HISE is an open source framework for building sample based virtual instruments combining a highly performant Disk-Streaming Engine, a flexible DSP-Audio Module system and a handy Interface Designer. The implementation of the [Faust integration](https://resonant-bytes.de/blog/gsoc-final-submission/) was the result of a Google Summer of Code project done by [Roman Sommer](https://resonant-bytes.de/about/) with the help of [Christoph Hart](https://github.com/christophhart) as mentor.

### [Hypercurve](https://github.com/johannphilippe/hypercurve)

<div><a href="https://github.com/johannphilippe/hypercurve"><img width="80%" class="mx-auto d-block" src="img/hybrid.png"></a>  </div>

Hypercurve is a library allowing you to combine several curve algorithms into a single 2D envelope. It is designed to be used in audio applications, for people who know how to enjoy a finely shaped curve. As shown above, you can perfectly combine gaussian curve with diocles cissoid curve, and plenty of other curve algorithms. The library can be used in C++, Lua, Csound and [Faust](https://github.com/johannphilippe/hypercurve/tree/main/faust_lib).

### [iPlug2](https://iplug2.github.io)

<a href="https://iplug2.github.io"><img width="70%" class="mx-auto d-block" src="img/iplug2.png"></a>

[iPlug2](https://iplug2.github.io) by [Oli Larkin](https://olilarkin.com) and the iPlug 2 developers (zlib-style license, [source](https://github.com/iPlug2/iPlug2)) is a C++ framework for cross-platform audio plugins and apps, built for VST3, CLAP, AU, AUv3, AAX and the web from the same code. Its [IPlugFaustDSP](https://github.com/iPlug2/iPlug2/tree/master/Examples/IPlugFaustDSP) example shows the Faust integration with a stereo filter and drive effect. In Debug builds the libfaust interpreter compiles a plugin's Faust `.dsp` file at runtime and recompiles it whenever it is saved, parameters and interface included. In Release builds the `faust` compiler generates C++ at build time with the `IPlugFaust_arch.cpp` architecture, with no runtime dependency. The interpreter can also ship inside the plugin, on iOS and visionOS too.

### [juce_faustllvm](https://github.com/olilarkin/juce_faustllvm)

[juce_faustllvm](https://github.com/olilarkin/juce_faustllvm) by [Oli Larkin](https://olilarkin.com), author of iPlug2, is a JUCE module that embeds the libfaust LLVM JIT compiler as a JUCE AudioProcessor and AudioPluginInstance, with supporting classes such as a Faust syntax highlighter for the JUCE code editor and a watcher that recompiles a `.dsp` file when it changes. Its core is based on the faustgen~ Max external by GRAME.

### Karl Hiner

[Karl Hiner](https://github.com/khiner)'s Faust editors, physical audio models of 3D objects, a converter of Ableton Live projects to Faust, and the tree-sitter grammar of Faust.

#### [Ableton2DawDreamer](https://github.com/khiner/ALS2DawDreamer)

[Ableton2DawDreamer](https://github.com/khiner/ALS2DawDreamer) (MIT) converts the Arrangement of an Ableton Live 12 Set (`.als`) into an editable [DawDreamer](#dawdreamer) project that renders without Live: an `arrangement.json` with the notes, device settings, levels, pans and sends, a `render.py` script and copies of the audio. Python schedules the MIDI, and Faust approximates Live's stock devices: about thirty `.dsp` programs and their libraries model the Operator and Drift synthesizers, Simpler and Drum Sampler, EQ Eight, Auto Filter, Compressor and Gate with sidechain, Delay, Chorus-Ensemble, Reverb, Saturator, Redux, Shifter and others, each run by DawDreamer's Faust processor.

#### [FaustLens](https://github.com/khiner/faustlens)

[FaustLens](https://github.com/khiner/faustlens) is a lightweight Faust compiler and editing library (GPL-3.0). On ARM64, it compiles Faust programs to native code with its own compact backend, without LLVM: a command-line compiler produces a file holding the machine code, the controls and the instance layout, which a host loads without the source, recompilation or a JIT entitlement. On other platforms, programs are lowered to a plan of DSP instructions run by an interpreter. FaustLens also provides the editing side of a bidirectional editor: source snapshots, occurrence queries, structural edits and scope-aware materialization, for an editor that works on both the text and the block diagram.

#### [FlowGrid](https://github.com/khiner/flowgrid)

<div><a href="https://github.com/khiner/flowgrid"><img width="50%" class="mx-auto d-block" src="img/flowgrid.png"></a> </div>

FlowGrid is an immediate-mode interface for Faust (functional audio language) programs. The full project state is backed by a persistent (as in persistent data structures) store supporting constant-time navigation to any point in project history.

#### [mesh2audio](https://github.com/GATech-CSE-6730-Spring-2023-Project/mesh2audio)

<div><a href="https://github.com/GATech-CSE-6730-Spring-2023-Project/mesh2audio"><img width="55%" class="mx-auto d-block" src="img/mesh2audio.png"></a> </div>

Generate axisymmetric 3D models, or import existing 3D models, and transform them into real-time playable physical audio models!

Supports fast DSP generation of physical audio models that sound decently realistic, as well as blazing fast 2D axisymmetric model generation, at the expense of some fidelity. It is an improvement of the [mesh2faust](https://hal.science/hal-03162901) tool.

The generated audio model can be played in real-time by "striking" (clicking) on mesh vertices in the 3D mesh viewer.

#### [MeshEditor](https://github.com/khiner/MeshEditor)

<div><a href="https://github.com/khiner/MeshEditor"><img width="50%" class="mx-auto d-block" src="img/MeshEditor.jpg"></a> </div>

Real-time mesh viewer and editor, using Vulkan and ImGui, and in-progress rigid body audio model, using Faust to render an object audio model to an audio graph.

#### [tree-sitter-faust](https://github.com/khiner/tree-sitter-faust)

[tree-sitter-faust](https://github.com/khiner/tree-sitter-faust) (MIT) is the [tree-sitter](https://tree-sitter.github.io/) grammar of Faust, with which editors highlight and navigate Faust code by its syntax tree. It follows the lexer and parser of Faust 2.95.4 and aims to accept every valid Faust program, with a test corpus checked in CI, and ships highlight, injection and locals queries. It is published on npm and PyPI, with bindings for C, Go, Node.js, Python and Rust and a WebAssembly playground, and it is the Faust parser of [nvim-treesitter](https://github.com/nvim-treesitter/nvim-treesitter), where Neovim users install it with `:TSInstall faust`.

### [MarteauFX](https://github.com/Simon-L/MfxFaust.lua)

<div><a href="https://github.com/Simon-L/MfxFaust.lua"><img width="60%" class="mx-auto d-block" src="img/marteaufx.png"></a> </div>

MarteauFX with Faust by [FergusL](https://github.com/Simon-L) (no license stated) is a desktop environment for prototyping Faust programs, written in LuaJIT with an ImGui interface. It opens a `.dsp` file, builds sliders, buttons, check boxes and bargraphs from the program's user interface, shows its output in an oscilloscope view, and supports live recompiling, hot reloading, soundfiles and MIDI. The Faust code is compiled at run time with Faust's LLVM backend, through [libMfxFaust](https://github.com/Simon-L/libMfxFaust), a shared library with a simple C API that statically links [a build of Faust with LLVM](https://github.com/Simon-L/faust-for-mfx); `install.sh` assembles these with the Lua application base [mfx-base-app](https://github.com/Simon-L/mfx-base-app). It targets Linux x86_64 (with PipeWire's JACK) and Windows x64.

### [Mephisto](https://github.com/aonurdemir/Mephisto)

<div><a href="https://github.com/aonurdemir/Mephisto"><img width="40%" class="mx-auto d-block" src="img/mephisto.jpg"></a>  </div>

Mephisto is a transpiler for converting sound patches designed using the graphical computer music environment Pure Data to the functional DSP programming language Faust. Faust itself compiles into highly-optimized C++ code. The aim of the transpiler is to enable creating highly optimized C++ code embeddable in games or other interactive media for sound designers, musicians and sound engineers.

### [Mephisto LV2](https://www.ventosus.ch/mephisto.lv2/)

<a href="https://www.ventosus.ch/mephisto.lv2/"><img width="40%" class="mx-auto d-block" src="img/mephisto-lv2.png"></a>

Mephisto LV2 is a Just-in-Time Faust compiler embedded in an LV2 plugin. Write LV2 audio/cv instruments/filters directly in your host in Faust DSP language without any need to restart/reload host or plugin upon code changes.

### [nagi](https://nagi.minimal-instruments.com)

<div><a href="https://nagi.minimal-instruments.com"><img width="60%" class="mx-auto d-block" src="img/nagi.png"></a> </div>

<span class="badge badge-success">Commercial</span> nagi is a local-first application for designing native audio plug-ins with a visual node graph and Faust DSP source. It provides live browser preview and builds signed VST3 and CLAP binaries for Windows, Linux, and macOS without requiring users to assemble a toolchain.

### [Nardwahl](https://git.toilville.dev/peterswimm/nardwahl)

Nardwahl is an open-source toolkit for inspecting and editing Nord Modular Classic `.pch` patches. It exports supported patch graphs to Faust source and can compile them into ARM plug-ins for the [Expert Sleepers disting NT](https://www.expert-sleepers.co.uk/distingNT.html) using the official disting NT API and an ARM GNU toolchain. Its DSP implementation aims for compatibility rather than cycle-accurate Nord Modular emulation.

### [nih-faust-jit](https://github.com/YPares/nih-faust-jit)

<div><a href="https://github.com/YPares/nih-faust-jit"><img width="55%" class="mx-auto d-block" src="img/nih-faust-jit.png"></a> </div>

A plugin to load Faust dsp files and JIT-compile them with LLVM. A simple GUI is provided to select which script to load and where to look for the Faust libraries that this script may import. The selected DSP script is saved as part of the plugin state and therefore is saved with your DAW project.

### [node-web-audio-api](https://github.com/ircam-ismm/node-web-audio-api)

[node-web-audio-api](https://github.com/ircam-ismm/node-web-audio-api) by the [Sound Music Movement Interaction team](https://www.stms-lab.fr/team/interaction-son-musique-mouvement/) of IRCAM (BSD-3-Clause) is an implementation of the Web Audio API for Node.js, with Node bindings to the Rust library [web-audio-api-rs](https://github.com/orottier/web-audio-api-rs). Its examples run Faust outside the browser: `@grame/faustwasm` compiles a Faust program, such as the French church bell model of the Faust examples, and plays it in an `AudioWorkletNode` of Node.js, with its parameters set from JavaScript.

### [pasfa - Paste Faust code!](https://github.com/Simon-L/pasfa)

<div><a href="https://github.com/Simon-L/pasfa"><img width="60%" class="mx-auto d-block" src="img/pasfa.png"></a> </div>

A paste service for Faust code, to be run on your own server; its public instance is no longer online.

### [pdast2faust](https://github.com/konsumer/pdast/tree/main/pdast2faust)

[pdast2faust](https://github.com/konsumer/pdast/tree/main/pdast2faust) by [David Konsumer](https://github.com/konsumer) (Zlib, [source](https://github.com/konsumer/pdast)) converts Pure Data patches into Faust programs. It is one of the command-line tools of pdast, a Rust workspace that parses a `.pd` patch and its abstractions into a JSON syntax tree, which other tools turn back into a patch, into a CLAP plugin compiled to WebAssembly or into a Mozzi sketch for Arduino. pdast2faust reads that tree and writes a `.dsp` file in which each object of the patch becomes a named definition in a `with` block, so that an outlet connected to several inlets is computed once. Each supported Pd object is a small Faust template: 90 are built in, mostly on the Faust libraries (`osc~` is `os.osc`, `lop~` is `fi.lowpass`, `vd~` is `de.fdelay`), and directories of templates can be added for externals. Control objects become signals computed at every sample, GUI objects become sliders, check boxes and buttons, and the README lists what cannot be translated, such as `expr` and the right-to-left order of `trigger`.

### [QLFAUST](https://github.com/njazz/QLFAUST)

<div><a href="https://github.com/njazz/QLFAUST"><img width="50%" class="mx-auto d-block" src="img/qlfaust.png"></a> </div>

QuickLook plugin for FAUST Programming Language using the [FaustSwiftUI](https://github.com/njazz/FaustSwiftUI) project, a SwiftUI-based dynamic UI renderer for Faust DSP JSON metadata. It parses the Faust UI JSON structure and displays corresponding SwiftUI controls like sliders, toggles, buttons, bargraphs etc.

### [SEAM Faust libraries and SEAM-LTM](https://s-e-a-m.github.io/faust-libraries/)

<div><a href="https://github.com/s-e-a-m/seam-ltm"><img width="40%" class="mx-auto d-block" src="img/seam-ltm.jpg" alt="The window of the LR2XHGR plugin of SEAM-LTM, which encodes a stereo signal to first-order Ambisonics, with its divergence and rotation sliders"></a> </div>

The [SEAM Faust libraries](https://s-e-a-m.github.io/faust-libraries/) of [SEAM](https://github.com/s-e-a-m) (Sustained Electro-Acoustic Music), by Giuseppe Silvi, Davide Tedesco and other members (GPL-3.0, [source](https://github.com/s-e-a-m/faust-libraries)), gather under `seam.lib` Faust functions for live electronics: Ambisonics and Gerzon's stereophony, Haar wavelet encoders, Linkwitz tone bursts, reverberators after Schroeder, Moorer and Dattorro, Agostino Di Scipio's feedback systems, and libraries for works by members of the group. [SEAM-LTM](https://github.com/s-e-a-m/seam-ltm) (Learning Through Making) is a teaching suite of 22 VST3 plugins written on the Steinberg SDK alone: converters and rotators for first-order Ambisonics, test-signal generators, measurement tools and the processors of two works. There, Faust is the specification and the C++ is written by hand for students to read: every DSP header opens with the definition of the SEAM libraries that it re-implements, and scripts compare the impulse responses of the Faust code and of the C++ sample by sample.

### [Soundpipe](https://github.com/PaulBatchelor/Soundpipe)

[Soundpipe](https://github.com/PaulBatchelor/Soundpipe) by [Paul Batchelor](https://paulbatchelor.github.io) (MIT) is a lightweight music DSP library written in C, for composers, sound designers and creative coders, which has been used by projects such as AudioKit. Part of its modules are ported from Csound and Faust: the autowah, compressor, pink noise, band-limited saw, square and triangle oscillators, vocoder and Zita-Rev1 reverb are generated from Faust programs by a script that wraps the Faust compiler's output in Soundpipe's module template.

### [wclap-rack](https://github.com/synth-is/wclap-rack)

[wclap-rack](https://github.com/synth-is/wclap-rack) by [synth.is](https://synth.is/) (MIT for the specification and reference tools) defines a format and reference host for distributing chains of WebCLAP plugins. It includes a generic Faust graph engine, `faust-runner`, example racks that use it and Faust-generated DSP templates for its `cppn-engine`.

## AI-assisted Faust

Projects where an AI model writes, repairs or generates the Faust code.

### [AutoReaper](https://github.com/onliner10/AutoReaper)

[AutoReaper](https://github.com/onliner10/AutoReaper) by [Mateusz Urban](https://github.com/onliner10) (MIT) is a Claude Code plugin for the [REAPER](https://www.reaper.fm) DAW: Claude reads the open project (tracks, FX, items, MIDI, routing, tempo map), makes the requested edits with ReaScript, and renders parts of the song to measure them, since it cannot listen. When no installed plugin does a job simply, such as a ducker keyed by the drums or a custom filter, Claude writes the effect in Faust. The effect runs in a CLAP plugin that embeds libfaust and the Faust libraries and keeps the code as its own state, so that the project stores it and Undo restores earlier code. The plugin window is a code editor with a Compile button, where the errors of Faust show on their lines, and an effect can listen to a sidechain and follow REAPER's transport.

### [BlackDog](https://zer0state.com/products/blackdog.html)

<div><a href="https://zer0state.com/products/blackdog.html"><img width="20%" class="mx-auto d-block" src="img/blackdog.png" alt="The BlackDog mark: a cream sine waveform with one green sample point on a black background"></a> </div>

[BlackDog](https://zer0state.com/products/blackdog.html), formerly FaustCoder, is a work in progress by [Zero State LLC](https://zer0state.com) ([repository](https://github.com/Zero-State-LLC/BlackDog)): a small language model specialized in writing, repairing, explaining and optimizing Faust programs, adapted from an open code model on an NVIDIA DGX Spark. Generated code is never trusted on the model's word: each candidate goes through the Faust compiler, run in a sandbox with [faustwasm](https://github.com/grame-cncm/faustwasm) and cross-checked with the native compiler, then through offline signal tests in the style of the Faust impulse tests, which reject silent, DC, NaN or clipping output. The same checks are planned as the reward of a compiler-feedback reinforcement-learning phase, and later lanes would verify the code produced by Faust's language backends, `faust2*` plugins and embedded boards. The training corpus is built from the Faust examples and libraries with a per-file and per-function license inventory. The compiler and signal harnesses are implemented; no model has been trained yet.

### [DSPCLAW](https://dspclaw.vercel.app/)

<div><a href="https://dspclaw.vercel.app/"><img width="60%" class="mx-auto d-block" src="img/dspclaw.jpg" alt="DSPCLAW: the sessions, the knobs of a synthesizer generated from Faust code, and the chat panel of the agent"></a> </div>

[DSPCLAW](https://dspclaw.vercel.app/) by [Li Xian](https://lmaxwell.github.io) (MIT, [source](https://github.com/lmaxwell/dspclaw)) is a Faust programming environment with an embedded AI agent, in the browser and as an Electron application for macOS and Windows. Synthesizers and effects are described in natural language; the agent, driven by OpenAI, Anthropic, Moonshot or any compatible model, reads, writes and compiles the Faust code with `@grame/faustwasm`, and the program appears as a VST-style control surface with radial knobs and grouping, played from a MIDI controller or the computer keyboard, or fed with a WAV loop to test an effect.

### [Faust agent kit](https://github.com/grame-cncm/faust-agent-kit)

The [Faust agent kit](https://github.com/grame-cncm/faust-agent-kit) by [GRAME](https://www.grame.fr) (MIT) gives coding agents such as Claude Code, Codex, Cursor or Gemini CLI the tools to check the Faust code they write instead of trusting their memory. It is an MCP server and command-line tool, [`@grame/faust-mcp`](https://www.npmjs.com/package/@grame/faust-mcp) on npm, three skills (writing and checking Faust, looking up the libraries, exporting to a target) and a Claude Code plugin. The agent compiles with [faustwasm](https://github.com/grame-cncm/faustwasm) and reads the exact error, renders offline and measures the sound with [faustprobe](#faustprobe), gets a frequency response, draws the block diagram and searches the documented library functions with their licenses, with no native Faust install. The [Using LLMs](https://faustdoc.grame.fr/manual/llm/) page of the manual describes it.

### [faust-synthetic-data](https://sletz.github.io/faust-synthetic-data/)

<div><a href="https://sletz.github.io/faust-synthetic-data/"><img width="60%" class="mx-auto d-block" src="img/faust-synthetic-data.jpg" alt="The demo page: tabs of categories, a list of synthesizers and the Poly Pad playing, with its waveform, volume and a keyboard"></a> </div>

[faust-synthetic-data](https://sletz.github.io/faust-synthetic-data/) by [Stéphane Letz](https://github.com/sletz) (MIT, [source](https://github.com/sletz/faust-synthetic-data)) is a seed corpus of 269 original Faust programs, from which training data for models that write Faust can be generated: description and code, explanations, variations, rewrites, repairs and measurements. Its categories (effects, synthesizers, physical models, spatial, control, analysis, generative, utilities, interfaces) are drawn from the projects of this page, and `scripts/harvest.py` lists the library functions and techniques that new entries use and the corpus does not cover yet. Each `.dsp` is commented and declares its category and tags; `scripts/check.py` compiles it, renders it with `faustprobe` and writes `index.jsonl`, and `IDIOMS.md` pairs idiomatic forms with the ones they replace, compared sample by sample. A demo page plays every program, compiled to WebAssembly with faustwasm.

### [gAIn FX](https://gainfx.app)

<div><a href="https://gainfx.app"><img width="60%" class="mx-auto d-block" src="img/gain-fx.jpg" alt="The gAIn FX live board: two rows of guitar pedals, from a noise gate and a wah to an amplifier, a cabinet, a delay and a reverb, wired between the guitar input and the output"></a> </div>

<span class="badge badge-success">Commercial</span> gAIn FX by [Chris Reedy](https://creedysolutions.com/studio) at [CREEDYSOLUTIONS LLC](https://creedysolutions.com) is a guitar pedalboard for the Mac where the pedals are written in Faust. You describe a pedal in plain words, your own AI assistant writes the Faust code, and the app compiles it on the Mac with libfaust and LLVM, checks it five ways for safety, and runs it live under a MIDI footswitch. Players share their pedals, with the Faust source, in a community inside the app.

### [Incant Audio](https://github.com/Losera/incant-audio)

<div><a href="https://github.com/Losera/incant-audio"><img width="50%" class="mx-auto d-block" src="img/incant-audio.png"></a> </div>

Incant Audio turns natural language descriptions into real-time VST3 audio effects and polyphonic synthesizers. A prompt is sent to an LLM (Gemini, Groq, OpenRouter, Ollama or Claude), which generates Faust DSP code; the code is validated, JIT-compiled through `libfaust`/LLVM and swapped into the live audio plugin without stopping playback, with generated parameters instantly exposed as host-automatable controls. If compilation fails, the compiler error is fed back to the LLM for automatic repair, up to three retries.

### [InvDSP](https://zmk5566.github.io/InvDSP/)

<div><a href="https://zmk5566.github.io/InvDSP/"><img width="60%" class="mx-auto d-block" src="img/invdsp.jpg" alt="The InvDSP demo page: a dry recording and the output of an unknown effect, side by side, with the error and real-time factor of the generated Faust program"></a> </div>

[InvDSP](https://zmk5566.github.io/InvDSP/) by [Zhengyang Kenny Ma](https://zmk5566.github.io/) (MIT, [source](https://github.com/zmk5566/InvDSP), [paper](https://zmk5566.github.io/InvDSP/paper.pdf)), a researcher at HKUST and the author of [ShallowGroove](#shallowgroove), turns an unknown audio effect into an editable Faust program, from recordings of its input and output. A language model proposes Faust signal graphs with bounded control ranges, helped by an index of the 1,052 functions of the Faust libraries; each candidate is compiled once and its sliders are fitted without gradients against a spectral and modulation loss, and the residuals go back to the model for the next revision. It runs on [faustwasm](https://github.com/grame-cncm/faustwasm), with libfaust's LLVM JIT as an option, and its page plays 24 of the generated Faust programs as WebAssembly plugins.

### [MAGDA](https://github.com/Conceptual-Machines/magda-core)

<div><a href="https://github.com/Conceptual-Machines/magda-core/"><img width="70%" class="mx-auto d-block" src="img/magda.png"></a> </div>

[MAGDA](https://magda.land) is a free, open source, cross-platform DAW (macOS / Windows / Linux, GPLv3, built on JUCE and Tracktion Engine). It includes an AI layer that operates the DAW symbolically through a small DSL: create tracks, load plugins, edit clips, build modulators, set up sidechains, etc. Every AI action becomes a normal DAW operation that is visible, editable, and undoable by the user.

Almost every built-in effect in the FX bank is written in Faust and compiled to native C++ at build time using the Faust compiler. There is also a dedicated Faust device that lets users write .dsp code directly inside the app. It runs through a WASM JIT compiler for live DSP execution, and includes an AI panel that can generate Faust code from a natural language prompt.

### [Pangea](https://pangea.audio)

[Pangea](https://pangea.audio) by [Conduit AI](https://github.com/conduit-ai) (AGPL-3.0-or-later, [source](https://github.com/conduit-ai/pangea-desktop)) is a community where music makers build audio plugins by describing them in plain words, audition them on their own loop in the browser, and push each version to their DAW. The sound of every Pangea plugin is a Faust program, sometimes with a small C++ logic module that plays notes, and a description of its panel. The published repository holds the parts that run on the member's Mac: a Tauri desktop app that installs Faust, JUCE, CMake and Ninja and builds the member's plugins, and a JUCE 8 plugin shell that compiles the Faust code to C++ and wraps the generated `mydsp` class for effects, or `mydsp_poly` for polyphonic instruments, into an Audio Unit and a VST3. Its 17 examples, among them a tape drift effect, a polyphonic saw, a dub keyboard with a shared echo, a fuzz pedal and a sidechain ducker, are each a `dsp.dsp` file.

### [Persistent Faust ](http://kageproduction.com/persistent_faust_free)

<div><a href="http://kageproduction.com/persistent_faust_free"><img width="55%" class="mx-auto d-block" src="img/persistent-faust.png"></a> </div>

[Persistent Faust](https://www.youtube.com/watch?v=pBuUHxbp9Nk) by [KageProduction](https://kageproduction.com) is a programmable DSP platform, not a fixed single-purpose audio effect. It can transform in real time into many kinds of plugins depending on the user’s needs. Users can create EQs, compressors, modulation effects, hybrid effects, and experimental audio tools. A built-in web GPT Assistant helps generate and improve Faust DSP code, even for non-programmers.

### [Pluginmaker.ai](https://www.pluginmaker.ai)

<div><a href="https://www.pluginmaker.ai"><img width="60%" class="mx-auto d-block" src="img/Pluginmaker.jpg"></a> </div>

<span class="badge badge-success">Commercial</span> Pluginmaker.ai is an AI-powered platform that creates audio plugins (VST/AU) from simple text descriptions. It runs entirely in the browser, requiring no coding or setup. Users can prototype synthesizers and effects quickly and preview them online. The generated plugins can be compiled as AU and VST3 format and used in DAWs like Ableton Live or Logic Pro. The platform is using Faust and [iPlug2](https://iplug2.github.io).

### [SOTA DAW](https://github.com/Ezekeiel32/sotadaw)

<div><a href="https://github.com/Ezekeiel32/sotadaw"><img width="60%" class="mx-auto d-block" src="img/sota-daw.jpg" alt="The performance view of SOTA DAW: scenes and clip slots built from an imported song"></a> </div>

[SOTA DAW](https://github.com/Ezekeiel32/sotadaw) by [Yeheskel Maor](https://tzpe-portfolio.netlify.app) (GPL-3.0) is a digital audio workstation for Linux, Windows and macOS with a producer agent built in: driven by Claude, GPT or OpenRouter models through MCP tools, it writes arrangements, mixes, renders and measures its own work, and proposes each change as a git commit that the user accepts or rejects. The engine is written in C++20 on Tracktion Engine and JUCE, and its instruments and effects are Faust programs: 134 `.dsp` files ship with it, from acid basses and drum machines to FM keys, banjo, erhu and duduk, compressors, delays and filters, compiled ahead of time to C++ by a script that calls `faust -lang cpp`. An instrument the agent writes is compiled when the song loads, by the interpreter backend of libfaust, and the compile errors are fed back to the agent until it builds. The first public beta was released in November 2026.

### [SuperJam](https://github.com/levtechs/superjam)

<div><a href="https://github.com/levtechs/superjam"><img width="60%" class="mx-auto d-block" src="img/superjam.jpg" alt="SuperJam playing a song: the timeline of sections and parts, the effect blocks, the mixer and the log of what the agent changed"></a> </div>

[SuperJam](https://github.com/levtechs/superjam) by [Lev Smolsky](https://github.com/levtechs) (no licence chosen yet) is an experimental Mac app, written in Rust, for a guitarist who wants to make songs: it listens while you play, keeps the phrases you mark, finds their tempo, key and chords, and adds drums and bass. An AI agent (Claude Code, opencode or any MCP client) does the studio work asked in plain words, and writes new effects as Faust programs. The faustwasm compiler turns each one into a WebAssembly module that the app runs with wasmtime, and its JSON gives the controls and the licences of the library functions used, so a block that pulls in a GPL function carries a warning. The built-in effects (drive, delay, chorus, compressor, gate...) and the eleven synths (808, FM piano, supersaw, wobble...) are Faust programs too.

### [Synthesizer-synthesizer](https://gitlab.com/dhuck/synthesis-synthesis)

This is a dual-course project for CS378 NLP and CS393P. The goal is to use language model guided program synthesis to synthesize Faust DSP code to ... automatically program synthesizers. Not guaranteed to work. In the slightest.

### [VibePlugin](https://k1ln.github.io/VibePlugin/)

<div><a href="https://k1ln.github.io/VibePlugin/"><img width="55%" class="mx-auto d-block" src="img/vibeplugin.jpg" alt="A plugin interface generated by VibePlugin"></a> </div>

[VibePlugin](https://k1ln.github.io/VibePlugin/) by [Kilian Hertel](https://github.com/k1ln) (AGPL-3.0, [source](https://github.com/k1ln/VibePlugin)) is a pair of VST3 plugins, an effect and a synth for macOS, Windows and Linux, that have no sound of their own: the user describes a plugin in a sentence, and Claude writes its DSP code and its HTML interface, which then play in the DAW and can be refined, shared as `.vstai` files or exported as standalone plugins. Since version 0.5.8, the DSP can be written in Faust instead of AssemblyScript: the model returns a `.dsp` program, which the WebAssembly libfaust of [faustwasm](https://github.com/grame-cncm/faustwasm), running inside the plugin's bundled runtime, compiles with no toolchain to install; an adapter wraps it in the plugin's interface, with voice allocation for instruments and parameters taken from the program's controls.

## Music and art

Musical pieces, performances, installations and sonifications.

### [Ambience](https://github.com/xaviergodart/xaviergodartcom)

<div><a href="https://github.com/xaviergodart/xaviergodartcom"><img width="30%" class="mx-auto d-block" src="img/ambience.png"></a> </div>

Ambience is an endless generative ambient piece by [Xavier Godart](https://www.xaviergodart.com), [coded in Faust](https://github.com/xaviergodart/xaviergodartcom/blob/main/audio/ambience.dsp) and compiled to WebAssembly so that it plays on his website from the ∞ link of its menu (the site's repository has no license). The program builds a drone of six detuned voices of sine, square and triangle oscillators through a Moog filter (`ve.moog_vcf`), opened by randomly triggered envelopes, a bass, and two lead lines whose random notes are quantized to a Dorian scale (`qu.quantize`) and played by a 16-step Euclidean sequencer; everything goes through the Greyhole reverb (`re.greyhole`) and an antialiased clipper (`aa.hardclip`). His [talk in French](https://www.xaviergodart.com/blog/2023-08-23-generative-music-with-faust-playground-1-meetup/) on generative music with Faust builds the same piece step by step.

### [ambient.garden](https://github.com/pac-dev/AmbientGarden)

<div><a href="https://github.com/pac-dev/AmbientGarden"><img width="70%" class="mx-auto d-block" src="img/ambient-garden.jpg"></a> </div>

[ambient.garden](https://ambient.garden/) is a musical landscape in a website, developed using [Teasynth](https://github.com/pac-dev/Teasynth) with these [Faust codes](https://github.com/pac-dev/AmbientGarden/tree/master/MusicSource). All the music in ambient.garden is generated from code. The music is then laid out in a landscape which can be explored, either interactively, or automatically when the autopilot is left on.

### [browse-liminale](https://github.com/Leon-Focker/browse-liminale)

<div><a href="https://liminale.leonfocker.de"><img width="60%" class="mx-auto d-block" src="img/browse-liminale.jpg" alt="Liminale web page: Start Liminale and Download buttons, seed number, rest frequency and occasional rain controls on a dark green panel, and an info text on the right"></a> </div>

[browse-liminale](https://github.com/Leon-Focker/browse-liminale) by [Leon Focker](https://leonfocker.de/) (AGPL-3.0) runs his generative music system _Liminale_, made for background listening, in the browser at [liminale.leonfocker.de](https://liminale.leonfocker.de). The composition, written in Common Lisp and compiled to WebAssembly with ECL, picks the notes in exact frequency ratios, with no tuning system; a seed number makes each piece unique and repeatable, and controls set the rests and an occasional rain. The sound is made by seven Faust programs compiled with faustwasm: `pluck`, `guitar`, `gong`, `pad`, `noise` and `sine` instruments, each holding all its voices, and a `master` bus with compression (`co.FFcompressor_N_chan`), reverb (`re.jpverb`) and `tanh` clipping. The same graph renders in an `OfflineAudioContext` to download a sound file of any length.

### [enecho](https://github.com/alainbonardi/enecho)

enecho by [Alain Bonardi](http://www.alainbonardi.net) (CICM, Paris 8 University; GPL-2.0) is Faust code written in 2022 for the preservation of the live electronics of _En Echo_, Philippe Manoury's piece for soprano and live electronics. `eCheapNoise.dsp` sends its input through four fractional delays (0, 9.3, 17.7 and 25 ms, `de.fdelay`) and multiplies each by an envelope read from a 512-sample noise wavetable at four inharmonic ratios of one frequency, mixed by sums and differences. `zeroCross.dsp` counts zero crossings (`ma.zc`) until it is cleared; the Max patch `zerocross.maxpat` uses it as `zeroCross~` to report the count. The repository also holds the piece's wavetables, converted for Faust in 2011.

### [fildesoi1_2_3](https://github.com/alainbonardi/fildesoi1_2_3)

Software (including [Faust code](https://github.com/alainbonardi/fildesoi1_2_3/tree/main/faustCodes), Max and PureData patches) to perform Fil de Soi 1 and Fil de Soi 2, mixed music pieces by [Alain Bonardi](http://alainbonardi.net) for acoustic guitar and electronics.

### [folia-faust](https://github.com/johannphilippe/folia-faust)

<div><a href="https://github.com/johannphilippe/folia-faust"><img width="35%" class="mx-auto d-block" src="img/folia.png"></a> </div>

This project is a Faust port from the original program of Folia (by Kaija Saariaho) electronic part originally made by Jean-Baptiste Barrière. The original (and still well sustained) project is a Max MSP program, and can be found on [Kaiha Saariaho website](http://jb.barriere.free.fr/KS-pieces/Folia-electronics.html).

This project is a proof of concept : porting Max patches to Faust is not only possible, it is also much more sustainable and it brings electronic works to the free software world.

### [I am sitting in a room](https://s-e-a-m.github.io/fc1969lais/)

<div><a href="https://s-e-a-m.github.io/fc1969lais/"><img width="50%" class="mx-auto d-block" src="img/i-am-sitting-in-a-room.jpg" alt="The window of the stereo version: the start checkboxes, the input channel selector, the input meters and the pre-section controls"></a> </div>

[I am sitting in a room](https://s-e-a-m.github.io/fc1969lais/) by [SEAM](https://github.com/s-e-a-m), the group of the [SEAM Faust libraries](#seam-faust-libraries-and-seam-ltm) (GPL-3.0, [source](https://github.com/s-e-a-m/fc1969lais)), is a realisation in Faust of Alvin Lucier's 1969 piece, in which a recorded voice is played back into the room and recorded again, over and over, until the resonances of the room replace the speech. Lucier gave only instructions, with the equipment of his time; this software is designed for the live electronic interpretation of the score. It comes in three versions, `1969lais.dsp`, `1969lais_LR.dsp` for stereo and `1969lais_WXYZ.dsp` for first-order Ambisonics, and runs in the browser on its project page.

### [Loomsong](https://github.com/hagopjay/x3d.music)

[Loomsong](https://github.com/hagopjay/x3d.music), part of [x3d.music](https://hagopjay.github.io/x3d.music/) by [hagopjay](https://github.com/hagopjay) (MIT), turns two pieces of music into X3D worlds where every thread, pin, tile and light is a note of the score: Beethoven's _Ode to Joy_ woven by a Jacquard loom, and Mozart's _Rondo alla Turca_ played by a pinned brass barrel and a clockwork Janissary band. The audio is rendered in code from the same score cards as the pictures: its 19 synthesized voices (strings, brass, choir, pad, bass, timpani, davul, drums...) are Faust programs sharing a `common.lib`, rendered at 48 kHz through [DawDreamer](https://github.com/DBraun/DawDreamer) next to a sampled grand piano.

### Luca Spanedda and Dario Sanfilippo, live electronics

Works of live electronics written or ported in Faust by Luca Spanedda and Dario Sanfilippo: complex adaptive systems, feedback and emergent behavior in the room.

#### [Audible Ecosystemics n.2](https://github.com/LucaSpanedda/Audible-Ecosystemics-2)

<div><a href="https://github.com/LucaSpanedda/Audible-Ecosystemics-2"><img width="55%" class="mx-auto d-block" src="img/audible-ecosystemics-2.jpg" alt="Signal-flow diagram of the Resample section of Audible Ecosystemics n.2: two microphone inputs, a looped memory buffer, sample readers, filters and delays feeding seven output signals"></a> </div>

[Audible Ecosystemics n.2](https://github.com/LucaSpanedda/Audible-Ecosystemics-2) (Feedback Study, 2003) is a work of live electronics by Agostino Di Scipio, first realised in Kyma, ported to Faust by [Dario Sanfilippo](https://www.dariosanfilippo.com) and [Luca Spanedda](https://lucaspanedda.github.io/), the author of [RITI](#riti-room-is-the-instrument), on the composer's instructions (MIT for the code of the porting; the composition remains Di Scipio's). Four microphones listen to the room, and the system derives from their signals the control signals that drive its granulators, samplers and feedback paths, through five signal flows written as Faust functions with integrators, local-maximum detectors, feedback delays and Butterworth filters, and sends the result to six outputs. A library documents where the Faust code follows or departs from the Kyma original. This reference version includes corrections made with the composer in May 2025; it was played in L'Aquila and at EMS 2025 in Paris, and the porting is discussed in a paper of that conference. The score is available from the composer.

#### [In/Finite](https://lucaspanedda.github.io/works/2025-07-07-InFinite.html)

[In/Finite](https://lucaspanedda.github.io/works/2025-07-07-InFinite.html) by [Luca Spanedda](https://lucaspanedda.github.io/) and [Dario Sanfilippo](https://www.dariosanfilippo.com) (MIT, [source](https://github.com/LucaSpanedda/In-Finite)) is a live performance system, written in Faust, in which networks of adaptive agents gradually decompose the incoming sound, after the processes of organic composting. Like the three families of organisms of biodegradation, three groups of four agents decompose the sound by filtering, all-pass diffusion and granular resampling. Each group is a feedback network with its own control-signal processing, compressors and limiters, the groups exchange energy through a time-variant matrix, and a global energy measure, the temperature of the model, sets how active each group is. The system, a `.dsp` file and its library, is compiled as a standalone application in double precision. It was performed at the IEEE International Symposium on the Internet of Sounds in L'Aquila in October 2025, and is described in a paper of its proceedings. It is by the author of [RITI](#riti-room-is-the-instrument).

#### [LISTEN: Local InSTrument ENvironment](https://github.com/LucaSpanedda/LISTEN)

[LISTEN](https://github.com/LucaSpanedda/LISTEN) by [Luca Spanedda](https://lucaspanedda.github.io/) (MIT) is a work of live electronics in which autonomous sound agents live on a physical object: an orchestral thunder sheet, driven into self-oscillation by the feedback between a pair of piezoelectric contact microphones and a pair of exciters placed on it. The agents listen to the sheet through feature extraction (spectral centroid, envelope followers, pitch variance) and regulate themselves, moving between stable regimes and chaotic ones, while the microphones are also projected through loudspeakers. The whole system is one Faust program, with its own filters, feedback delays, Larsen auto-regulation, samplers and pulse-width modulation, compiled as a standalone application in double precision with `faust2caqt` or `faust2jaqt`. This version was performed at the ZHdK Lange Nacht in Zurich in May 2026.

#### [RITI: Room Is The Instrument](https://github.com/LucaSpanedda/RITI)

<div><a href="https://github.com/LucaSpanedda/RITI"><img width="50%" class="mx-auto d-block" src="img/rtti.png"></a> </div>

RITI: Room Is The Instrument by [Luca Spanedda](https://conservatoriosantacecilia.academia.edu/LucaSpanedda/CurriculumVitae), is a piece based on a complex system capable of manifesting emergent and chaotic behaviors, where the acoustic personality of an environment (digital or physical) becomes a case of study for the performance and is reflected in terms of variation in the behavior of the system itself. The DSP code is written in Faust. See a video of a "studio" [performance of the system](https://youtu.be/QLzzQpEkWdE?si=PHADoLzECmHjQCmC).

### [Plant orchestra](https://github.com/quentinorh/biodata-pico)

<div><a href="https://github.com/quentinorh/biodata-pico"><img width="60%" class="mx-auto d-block" src="img/biodata-pico.jpg" alt="The sensor clipped to a plant, and its signal displayed on a phone"></a> </div>

[RPI Pico Sylvestre Orchestre](https://github.com/quentinorh/biodata-pico), by [Quentin Orhant](https://quentino.io) for the [CC Lab](https://climatechangelab.org) association, makes music from the electrical micro-variations of a plant. A sensor based on Sam Cusumano's MIDI Sprout measures the conductivity of a leaf; a Raspberry Pi Pico 2 W times its pulses, opens a Wi-Fi access point and serves a web page to a phone, which draws the signal and sonifies it. The instruments are precompiled Faust patches in WebAssembly, from [Ambient Garden](https://ambient.garden), played by the [Teasynth](#teasynth) engine.

### [Reflex-in](https://inria.hal.science/hal-04093045/document)

<div><a href="https://inria.hal.science/hal-04093045/document"><img width="60%" class="mx-auto d-block" src="img/reflex-in.png"></a> </div>

Reflex-in is a sound installation that uses brain-wave streams to create music composition within the Web environment in real time. The work incorporates various state-of-the-art Web technologies, including Web Audio, WebSocket, WebAssembly, and WebGL. The music generated from the algorithm - mapping brain wave signal to musical events - aims to produce a form of furniture music that is relaxing and meditative, possibly therapeutic. The synthesizer part is created from Faust DSP and the installation can be [tested here](https://fr0stbyter.github.io/jspatcher/dist/?projectZip=https://static.shren.site/reflex-in/project.zip&file=main.jspat&runtime=1).

### [Sentinelle](https://framagit.org/jeromeabel/sentinelle)

<div><a href="https://framagit.org/jeromeabel/sentinelle"><img width="50%" class="mx-auto d-block" src="img/sentinelle.jpg" alt="Sentinelle installation in a bare concrete room: a robotic head on a tall black tripod projecting red laser lines across the ceiling and walls"></a> </div>

[Sentinelle](https://jeromeabel.net/workshop/sentinelle/) is a sound and robotic art installation made by [Jérôme Abel](https://jeromeabel.net/). A robot-probe is placed in a dark place, a cellar. It scans its surroundings with two lasers. The reliefs of the old walls, their imperfections, mold, appear thanks to the perfectly straight lines of the lasers. Its movements are synchronized with a sound program. From these very simple visual and sound choreographies are born an imaginary on its functioning and the origin of its presence. The spectator observes in a mirror a robot which observes and testifies. Does it communicate with other systems? Does it send information? Its energy is precious, like a heartbeat or a breath, it works in a segmented way with periods of silence. Likewise, his movements are slow and relentless.

Faust objects from [https://github.com/grame-cncm/faust/tree/master-dev/examples](https://github.com/grame-cncm/faust/tree/master-dev/examples) included with [pd-faustgen](https://github.com/agraef/pd-faustgen):

- examples/gameaudio/bubble
- examples/delayEcho/echo
- examples/gameaudio/rain
- examples/generator/sawtoothLab

### [SmartFaust](https://www.grame.fr/articles/smartfaust-5d839e9c3a877)

<div><a href="https://www.grame.fr/articles/smartfaust-5d839e9c3a877"><img width="50%" class="mx-auto d-block" src="img/smartfaust.jpg"></a>  </div>

SmartFaust is a concept of musical applications for smartphones. These applications have the particularity of only using the user's gestures and not by tapping on the device's screen. Made for iOS and Android, they can also use the motion sensors of these devices to make them real musical instruments.

Smartfaust applications are based on the Faust (Functional Audio Stream) programming language developed by Grame over the last 15 years and recognized as a standard in the field of real-time signal processing for audio.

The SmartFaust applications were first used for the creation of the pieces Mephisto (for drums and cell phone ensemble), Belzebuth (participative piece for public equipped with Smartphones), Iblis (for clarinet and cell phone ensemble) and Bélial (for harp and cell phone ensemble) written by the composer Xavier Garcia.

From this same technology were later created the applications "Geek Bagatelles" (2016) and "GameLan" (2019).

Download here: [Android](https://play.google.com/store/search?q=smartfaust&c=apps) & [iOS](https://www.apple.com/fr/search/smartfaust?src=globalnav)

### [souffle](https://github.com/CesarChaussinand/souffle)

<div><a href="https://github.com/CesarChaussinand/souffle"><img width="45%" class="mx-auto d-block" src="img/souffle.png"></a> </div>

souffle by [César Chaussinand](https://github.com/CesarChaussinand) (CC BY-NC-SA 4.0) is an electronic track at 110 BPM written entirely in Faust: the program [`souffle.dsp`](https://github.com/CesarChaussinand/souffle/blob/main/souffle.dsp) is the whole piece, form included, since a clock built on `os.phasor` counts beats, bars and sections and switches the parts on and off. It combines a resonant sawtooth bass (`fi.resonlp`), a synthesized kick, an arpeggio of noise through resonant band-pass filters (`synreson.lib`) with echoes, and a bell made of triangle oscillators and the `pm.englishBell` physical model, all sent into two modulated feedback comb filters with cubic distortion (`ef.cubicnl`). It runs in the Faust online IDE, and a [recording](https://soundcloud.com/cesar3000/souffle) is on SoundCloud.

### [Streetlight Symphony](https://streetlight-symphony.de/)

<div><a href="https://streetlight-symphony.de/"><img width="60%" class="mx-auto d-block" src="img/streetlight-symphony.jpg" alt="Night map of the Wandsbek district of Hamburg with the live traffic lights glowing red and green at the crossroads"></a> </div>

[Streetlight Symphony](https://streetlight-symphony.de/) by [Tassilo Winkelbauer](https://github.com/twinkelbauer) ([source](https://github.com/twinkelbauer/streetlight-symphony)) turns the live open data of Hamburg's roughly 20,000 traffic lights into music on a dark night map of the city. Every phase change of a light near the centre of the screen rings as a bell, a pluck or a bass note in a shared harmony, while car counts, light activity and the map position drive the knobs of a device rack, so that panning the map changes the mood. Three of its instruments are Faust programs compiled to WebAssembly with faustwasm and run as AudioWorklets beside Tone.js: `bass.dsp`, a saw voice through a resonant lowpass with a filter envelope; `bell.dsp`, banks of FM bells and soft plucks; and `plucks.dsp`, a Karplus-Strong string, a glassy FM bell and a bright FM chime, one for each kind of traffic light (cars, bikes and pedestrians). Each voice is spelled out with `par()` so that it gets its own frequency, gate, gain and pan.

### [Virtual Rhizome](https://www.vrcarinola.com/virtual-rhizome)

<div><a href="https://www.youtube.com/watch?v=cGZB44KI9Y0"><img width="60%" class="mx-auto d-block" src="img/virtual-rhizome.png"></a>  </div>

By [Vincent Carinola](https://www.vrcarinola.com). [Virtual Rhizome](https://www.vrcarinola.com/virtual-rhizome) responds to a proposal by [Christophe Lebreton and Jean Geoffroy](https://www.lisilog.com/shc/) to compose a work for the original Smart Hand Computer system, developed at the GRAME-CNCM using the Faust language and allowing to play smartphones as an instrument.

The work takes the form of a labyrinth, a kind of virtual architecture that could be compared to Borges' "garden of branching paths", within which the musician evolves by adapting his gestures to the constraints of different types of situations. Each situation is characterized by an autonomous functioning of the system, that the musician must apprehend in order to find the key allowing him to modify it and to move towards another situation. But in order to orientate himself well, he must create a mental representation of the structure of the work. The performer then becomes an explorer of a world that he unveils, but isn't that what he has always been?

Virtual rhizome owes much to the availability and enthusiasm of Jean Geoffroy and Christophe Lebreton. It is amicably dedicated to them.

## Research and academia

Research projects, papers, theses and scientific tools.

### [Accessible musical web applications for individuals with disabilities](https://www.matteoolivo.com/applications_fr.html)

<div><a href="https://www.matteoolivo.com/applications_fr.html"><img width="65%" class="mx-auto d-block" src="img/molivo.jpg"></a> </div>

Series of accessible musical web applications aimed to individuals with intellectual disability and cognitive impairments. The applications are designed for an educational program, based on writing and performing a musical composition evoking a natural soundscape. Their responsive interfaces automatically adapt to all screen sizes; in this way they can be used on all kind of devices (smartphone, laptop, etc.). On mobile devices, some sound parameters of the applications can be controlled by the device movement (through accelerometer mapping). Some applications are also MIDI controllable.

The applications are developed in JavaScript, using the Web Audio Api, and some DSP are written in Faust and compiled to Web Audio nodes.

The project, developed by Matteo Olivo, was presented at [SMC 2022](https://smc22.grame.fr) and [SMC 2024](https://smcnetwork.org/smc2024/#programmeOnline).

### [ADAC](https://adac.readthedocs.io)

<div><a href="https://adac.readthedocs.io"><img width="60%" class="mx-auto d-block" src="img/adac.jpg" alt="ADAC pipeline diagram: a differentiable PyTorch/FLAMO model is exported to a JSON intermediate representation, then to a Faust .dsp file targeting plugins, web, embedded and FPGA"></a> </div>

[ADAC](https://github.com/cucuwritescode/adac) (Automatic Differentiable Audio Compilation, MIT, [paper](https://arxiv.org/abs/2606.21277)) by Facundo Franchino compiles audio processors designed and trained in differentiable frameworks such as [FLAMO](https://github.com/gdalsanto/flamo) into Faust code. It walks the model graph, extracts the delays, gains, matrices and filters into a JSON intermediate representation, and generates a Faust program, from which the Faust tools build plugins, web, embedded or FPGA versions. It can also republish the model to a running Faust plugin during training, so that the optimization can be heard as it runs, add macro controls such as RT60, dry/wet and pre-delay without touching the trained parameters, and compute a stability certificate for every feedback loop before export.

### [Ambisonics in KMH studios and Lilla salen](https://github.com/friskgit/kmh_ls)

The general idea behind using ambisonics for diffusing sounds in a space is to, in the first stage, encode an audio signal to a representation of a sound field - a B-format signal. This B-format signal is independent of whatever speaker array the signal will later be diffused on. In the second stage the B-format signal is decoded to the layout of a particular speaker array. In between these two stages a number of transformations may be applied, but the sound source specification may conveniently be specified in the encoder. The decoders are written in Faust.

### [A Technical Framework for Musical Biofeedback in Stroke Rehabilitation](https://arxiv.org/abs/2012.00323)

<div><a href="https://arxiv.org/abs/2012.00323"><img width="55%" class="mx-auto d-block" src="img/stroke-biofeedback.jpg" alt="System schematic of the biofeedback framework: a person wearing wireless sensors on trunk and foot, whose data drive sensor processing, feedback strategy and music generation blocks that output sound"></a> </div>

We here present work a generalized low-level technical framework aimed to provide musical biofeedback in post-stroke balance and gait rehabilitation, built by an iterative user-centered process. The framework comprises wireless wearable inertial sensors and a software interface developed using inexpensive and open-source tools. The interface enables layered and adjustable music synthesis, real-time control over biofeedback parameters in several training modes, and extensive supplementary functionality. JUCE and [FAUST](https://github.com/prithviKantanAAU) are used to create a versatile architecture for layered, yet computationally efficient real-time music synthesis.

### [Audio Anywhere](https://muses-dmi.github.io/audio_anywhere/overview/)

<a href="https://muses-dmi.github.io/audio_anywhere/overview/"><img width="60%" class="mx-auto d-block" src="img/audio-anywhere.png"></a>

The goal of Audio Anywhere is to explore the idea of compile once, run anywhere for audio DSP code. Audio Anywhere combines Faust, for audio DSP code, and HTML5 to enable development of modern audio synthesis and effects tools. There are currently three main repos for this work:

- [AA examples](https://github.com/bgaster/aa_examples)
- [AA standalone app](https://github.com/bgaster/aa_standalone)
- [AA Wasmtime runtime](https://github.com/bgaster/aa_wasmtime)

### [Audio DSL Bench](https://github.com/sletz/audio-dsl-bench)

<div><a href="https://github.com/sletz/audio-dsl-bench"><img width="50%" class="mx-auto d-block" src="img/audio-dsl-bench.jpg" alt="Benchmark chart comparing audio DSP languages against the fastest Faust build across 38 programs"></a> </div>

[Audio DSL Bench](https://github.com/sletz/audio-dsl-bench) by [Stéphane Letz](https://github.com/sletz) compares 38 DSP programs implemented in Faust, onda, Cmajor, YDSP and hand-written C++. The benchmark checks outputs and measures performance in the same harness using Faust’s C++, LLVM JIT and `ocpp` backends. The fastest Faust build for each program serves as the reference in the charts.

### [Bespoke Anywhere](https://nime.pubpub.org/pub/8jaqbl7m/release/1)

This paper reports on the Audio Anywhere project, a framework for working with audio plugins that are compiled once and run anywhere. At the heart of Audio Anywhere is an audio engine whose Digital Signal Processing components are written in Faust and deployed with WebAssembly, by Benedict Gaster and Ryan Challinor, presented at [Nime 2021](https://nime.pubpub.org/nime-2021).

### [Beyond Key Velocity: Continuous Sensing for Expressive Control on the Hammond Organ and Digital Keyboards](http://instrumentslab.org/data/giulio/giulioMoroThesis.pdf)

<div><a href="http://instrumentslab.org/data/giulio/giulioMoroThesis.pdf"><img width="50%" class="mx-auto d-block" src="img/thesis-moro.png"></a>  </div>

By [Giulio Moro](https://scholar.google.co.uk/citations?user=1P92P3kAAAAJ&hl=en). In this thesis we seek to explore the potential for continuous key position to be used as an expressive control in keyboard musical instruments, and how pre- existing skills can be adapted to leverage this additional control. The nonlinear waveguide physical model of a flute has been developed in Faust.

### [Body Brain Digital Musical Instrument (BBDMI)](https://gitlab.huma-num.fr/bbdmi/bbdmi)

<div><a href="https://gitlab.huma-num.fr/bbdmi/bbdmi"><img width="40%" class="mx-auto d-block" src="img/logo-bbdmi.png"></a> </div>

BBDMI project aims at making music from electrical signals of the muscle and the brain using EMG and EEG technologies. Producing instrumental prototypes in an open way (open software and open hardware) and to document them in the framework of open science (FAIR). The modular system is built with Max/MSP and [interfaced with Faust](https://gitlab.huma-num.fr/bbdmi/bbdmi/-/tree/main/faust?ref_type=heads) for the purpose of analyzing, processing and mapping electrophysiological signals to sound. The paper _An Interactive Modular System for Electrophysiological DMIs_ received [a best paper award at Audio mostly 2023](https://audiomostly.com/2023/program/awards/).

### [Brainwave Virtual Instrument](https://github.com/nicodaleman/brainwave_virtual_instrument)

<div><a href="https://github.com/nicodaleman/brainwave_virtual_instrument"><img width="40%" class="mx-auto d-block" src="img/BVIGUI.png"></a>  </div>

The Brainwave Virtual Instrument (BVI) is an open-source software synthesizer built in the programming language Faust. Its purpose is to facilitate the exploration of electroencephalogram (EEG) and other brain data through sonification. Pre-recorded data is translated as parameter controls of the instrument in the form of Open Source Control (OSC) messages that are generated and streamed by a small python program.

The instrument can easily be distributed and compiled to different targets thanks to Faust’s flexibility. Frequency Modulation synthesis provides a comprehensive approach to textural parameters of sounds, so that musical composition and improvisation based on a creative use of brain data become feasible. This is exemplified by the Brainwave Etudes (BE), a series of compositions inspired by measurements of brain activity during different states of mind.

The BVI was created for two major purposes: on the one hand, to find musical structures that relate to each other in order to present an aesthetic proposal, and on the other, to create a tool that familiarizes scientists and researchers in the field of neuroscience with sonification techniques, and the exploration of brain activity through sound. An extended presentation of the system can be found in this [IFC 2020 paper](https://ifc20.sciencesconf.org/332720/18_D_ALEMAN_ET_AL_W_2.pdf).

### [Cantor Digitalis](https://github.com/ChorusDigitalis/CantorDigitalis-faust)

<div><a href="https://github.com/ChorusDigitalis/CantorDigitalis-faust"><img width="50%" class="mx-auto d-block" src="img/cantor-digitalis.jpg" alt="Bimanual control of Cantor Digitalis on a graphic tablet: one hand selects the vowel in a 2D vowel space, the other draws the pitch with a stylus along a keyboard-like strip"></a> </div>

The Cantor Digitalis is a singing voice synthesiser controlled in real time by chironomy, i.e. by manual gesture, using interfaces such as a stylus or the fingers on a graphics tablet. More generally, it can be controlled using any MIDI interface. The synthesiser has been [reimplemented in Faust](https://github.com/ChorusDigitalis/CantorDigitalis-faust) by [Grégoire Locqueville](https://www.linkedin.com/in/grégoire-locqueville-8817a883) during his [PhD thesis](https://www.theses.fr/2022SORUS180).

### [Crossroad2Effects](https://github.com/SamKouteili/Crossroad2Effects)

<div><a href="https://github.com/SamKouteili/Crossroad2Effects"><img width="70%" class="mx-auto d-block" src="img/Crossroad2Effects.png"></a> </div>

Crossroad2Effects, the functional successor to [@jatinchowdhury's](https://github.com/jatinchowdhury18) [CrossroadsEffects](https://github.com/jatinchowdhury18/CrossroadsEffects), is a genetic algorithm infrastructure for filter exploration. Provided with dry and wet sound file, Crossroad2Effect determines the filter that tampered the dry file and presents it as a Faust program. This allows users to have granular access to analog or VST filters through a programming interface. This project constructs its genetic algorithm search on top of pedalboard, Spotify's new plugin API.

### [Dataflow Based FPGA Program Synthesis](https://github.com/jgelfman/Dataflow-Based-FPGA-Program-Synthesis-Capstone)

<div><a href="https://github.com/jgelfman/Dataflow-Based-FPGA-Program-Synthesis-Capstone"><img width="70%" class="mx-auto d-block" src="img/Dataflow-FPGA.png"></a>  </div>

A Yale-NUS BSc. (Hons) in Mathematical, Computational, and Statistical Sciences Capstone: an FPGA Program Generator written in Python that takes dsp-sig XML Dataflow Graphs created using Faust to produce FPGA programs in VHDL.

### [Faust Amp Lab](https://github.com/micbuffa/GuitarAmpSimLabFullFaust)

<div><a href="https://github.com/micbuffa/GuitarAmpSimLabFullFaust"><img width="90%" class="mx-auto d-block" src="img/faust-amp-lab.jpg" alt="The signal chain of Faust Amp Lab: preamp, tone stack, power amp, reverb and cabinet simulation"></a> </div>

[Faust Amp Lab](https://github.com/micbuffa/GuitarAmpSimLabFullFaust) by Michel Buffa and Jérôme Lebrun, the authors of [Web Audio Modules](#web-audio-modules), is a grey-box simulation of a tube guitar amplifier written entirely in Faust, made to experiment with every stage of the chain rather than to capture a single amp. A main `.dsp` file chains a preamp, six passive tone stacks with makeup gain (Mesa, Marshall JCM800, Vox AC30, Fender, Soldano), a push-pull power amp with sag, a reverb and a cabinet made of FIR filters. Two preamps can be chosen: a multi-stage model with grid current, cathode bias, an optional dynamic stage, antialiasing and presets for classic amps, and a Faust port of the Guitarix tube model. A Python script turns cabinet impulse responses into Faust FIR filters, computed only when selected. Two end-user versions were generated as Web Audio Modules with `faust2wam`, in a host page with Faust effect pedals and a backing-track player. A paper on the project is announced for the International Faust Conference 2026.

### [faustax](http://dirt.design/faustax/)

[faustax](https://github.com/DBraun/faustax) by David Braun, author of [DawDreamer](#dawdreamer), provides batched, differentiable audio effects for JAX (MIT), for parameter estimation, style transfer, automatic mixing and data augmentation. Each effect is a small Faust program, mostly built from the Faust libraries, compiled ahead of time by Faust's NNX backend into a Flax NNX module that works with `jax.jit` and `jax.vmap`; the generated modules are shipped, so users need no Faust compiler.

With Adam Finkelstein, the same author wrote [PEACE](https://github.com/DBraun/PEACE) ([ISMIR 2026 paper](https://arxiv.org/abs/2610.03405)), a joint embedding of effect code and audio. It ranks a gallery of Faust programs by how well each explains a processed recording, identifies an effect chain without its settings, and renders the retrieved programs on new audio with the bundled Faust sources of 21 effects; programs are parsed with tree-sitter-faust. An [embedding explorer](https://dbraun.github.io/PEACE-map/) is online.

### [FaustCGP](https://git.sr.ht/~led/faustcgp)

Generate new audio synthesizers and filters in FAUST with Recurrent Cartesian Genetic Programming. Given a target sound or impulse response as input, the RCGP will return a FAUST synthesizer or filter, respectively, that best approximates the given signal or impulse response. Samples for an early version of the software can be found [here](https://onkyo.u-aizu.ac.jp/faustcgp-demo).

### [Faust Mass-Interaction](https://mi-creative.github.io/tool_miFaust.html)

<a href="https://mi-creative.github.io/tool_miFaust.html"><img width="55%" class="mx-auto d-block" src="img/topo.jpg"></a>

mi_faust implements 1D mass-interaction models in the Faust programming language. Starting from a scripted model description (see [MIMS](https://github.com/mi-creative/MIMS)), mi_faust compiles a physical model into Faust code. It handles this by generating routing functions between all the masses and all the interactions in the model. The same work now ships with Faust as the [mi.lib](https://faustlibraries.grame.fr/libs/mi/) library.

Head over to the FAUST community page to see examples of a series of instruments created in mi_faust, and available as web-apps !

### [fb_suppression](https://github.com/dariosanfilippo/automatic_larsen_suppression)

<a href="https://github.com/dariosanfilippo/automatic_larsen_suppression"><img width="40%" class="mx-auto d-block" src="img/automatic-larsen.png"></a>

ALS - Automatic Larsen Suppression algorithms implementing adaptive filtering through spectral centroid calculation, and adaptive frequency shifting through RMS calculation.

### [ForceHost](https://gitlab.com/ForceHost)

<div><a href="https://gitlab.com/ForceHost"><img width="50%" class="mx-auto d-block" src="img/forcehost.jpg" alt="ForceHost architecture: Faust code compiled by faust2esp32 into ESP32 firmware that drives a 1-DoF force-feedback servo, serves a web GUI and connects to libmapper and an external synthesis environment"></a> </div>

ForceHost: an open-source toolchain for generating firmware embedding the authoring and rendering of audio and force-feedback haptics, by Christian Frisson, Mathias Kirkegaard, Thomas Pietrzak, and Marcelo M. Wanderley presented at [Nime 2022](https://nime.pubpub.org/pub/jtdpakvp/release/1). The Faust compiler has been modified to support haptics.

### [FPGA-Based Spherical Speaker Arrays](https://github.com/inria-emeraude/fpga-dome)

<div><a href="https://github.com/inria-emeraude/fpga-dome"><img width="60%" class="mx-auto d-block" src="img/fpga-dome.jpg" alt="The CAD model of the loudspeaker array: an upper dome and a lower ring of speakers, held by printed joints on metal rods"></a> </div>

[FPGA-Based Spherical Speaker Arrays](https://github.com/inria-emeraude/fpga-dome) by Romain Michon, Maxime Popoff, Pierre Cochard and Tanguy Risset of the [Emeraude team](https://team.inria.fr/emeraude/) holds the source files of the paper _Towards Affordable FPGA-Based Spherical Speaker Arrays_, presented at the 2026 Linux Audio Conference in Maynooth: the CAD files of a dome of loudspeakers (OpenSCAD and SolidWorks, with STL exports for printing the holders), and its Ambisonics decoder, written in Faust with near-field compensation filters. The same team develops the [Syfala project](#syfala-project), which compiles Faust programs for FPGAs.

### [Genetic Programming to Creative Sound Synthesis](https://github.com/barnabycollins/MEng-Project)

<div><a href="https://github.com/barnabycollins/MEng-Project/"><img width="70%" class="mx-auto d-block" src="img/barnabycollins.jpg"></a> </div>

This [paper](https://www.researchgate.net/publication/360298528_Application_of_Genetic_Programming_to_Creative_Sound_Synthesis_in_Web_Audio) and project explores how genetic programming (GP) can be applied to creative sound synthesis in the browser using the Web Audio API. It presents a system that automatically evolves synthesizer structures and parameters through mutation and selection, allowing users to discover novel and complex sounds without manually designing synthesis patches. The goal is to combine algorithmic creativity, modular synthesis, and real-time web audio in an accessible environment. Faust is the synthesis description language used to define all sound-generating and processing modules (oscillators, filters, effects, FM, subtractive, etc.). The system can be [tested here](https://explorer.barnabycollins.com).

### [GHG (Gruppenhorchgerät)](https://github.com/mygamingaccount/ghg-hydrophone-demo)

<div><a href="https://github.com/mygamingaccount/ghg-hydrophone-demo"><img width="50%" class="mx-auto d-block" src="img/GHG.png"></a> </div>

The project is a demonstration of a technique called delay-sum beamforming with the aim to replicate the sound heard by operators of passive sonar devices used in the second world war. Listen to the video [here](https://peertube.linuxrocks.online/w/bhwAfSG6F2baCNsUPjcqVq). The simulation code is written in Faust.

### [Goethe](https://github.com/cmk/goethe)

[Goethe](https://github.com/cmk/goethe) by [Chris McKinlay](https://github.com/cmk) (MIT) is a library of category-theoretic abstractions for Faust. It reads the block-diagram algebra of Faust as a delay-guarded feedback symmetric monoidal category, after the paper _Monoidal Streams for Dataflow Programming_ (Di Lavore, de Felice and Román, 2022), and makes that structure explicit with named combinators such as `id`, `compose`, `first`, `second`, `braid`, `dimap` and `fbk`, each documented with its categorical role and with its reading as a Faust block diagram. A concept map relates the constructs of the paper to those of Faust (`,` is the tensor, `:` the composition, `mem` the delay and `~` the feedback operator), and the library comes with worked examples and tests.

### [Integrating 1-DoF force feedback interactions in self-contained DMIs](https://escholarship.mcgill.ca/concern/theses/b5644x49k)

<div><a href="https://escholarship.mcgill.ca/concern/theses/b5644x49k"><img width="50%" class="mx-auto d-block" src="img/thesis-kirkegaard.png"></a>  </div>

By [Mathias Kirkegaard](http://www-new.idmil.org/people/mathias-kirkegaard/). This thesis presents a system for designers of Digital Musical Instruments (DMIs) to explore the integration of 1 degree of freedom (DoF) force feedback interactions in new self-contained instruments. The system developed consists of an open-source graphical tool and a rotary force-feedback device made from commercially available components to facilitate the authoring of audio-haptic applications. Implementing an early prototype is used to inform the development of the graphical editing tool and its integration in an embedded audio-haptic environment using the functional programming language Faust for real-time signal processing.

### [kromosynth](https://github.com/synth-is/kromosynth)

<div><a href="https://github.com/synth-is"><img width="20%" class="mx-auto d-block" src="img/kromosynth.png" alt="The kromosynth icon: white horizontal bars on a black background"></a> </div>

[kromosynth](https://github.com/synth-is/kromosynth) is a system for sonic exploration with evolutionary algorithms by [Björn Þór Jónsson](https://github.com/bthj), the engine behind [synth.is](https://synth.is) ([JAES paper](https://doi.org/10.17743/jaes.2022.0137)): a quality-diversity search breeds sounds and keeps the most diverse and best ones. On the site, the sounds evolved by the community are laid out on an interactive map arranged by sonic similarity, each dot playing its sound when hovered or tapped, with a filter per substrate, Faust among them; sound families can be traced through phylogenetic trees, and visitors can grow their own sounds, save the ones they like and drop them into an Ableton Live set.

Faust enters the search in two ways. In the original substrate, where pattern-producing networks drive audio graphs, a node of the graph can be one of 37 ready-made Faust modules: bells, physical models of strings, winds and percussion, reverbs, filters and effects. The more recent Faust substrate evolves whole programs: a genome is an expression tree over a vocabulary of standard-library functions (oscillators, envelopes, filters, physical models, delays, anti-aliased waveshapers, FM) and network-generated waveforms, grown from hand-written seed voices, and it becomes a self-contained Faust voice declaring `freq`, `gain` and `gate` plus its evolved sliders, which stay playable. On synth.is these programs are compiled in the browser by the Faust compiler built to WebAssembly, rendered offline to be heard on the map or played live from the computer keyboard, and they can be downloaded as a compiled WebAssembly module with its parameter descriptor.

These voices are played live, with no samples, by [kromosynth-plugin](https://github.com/synth-is/kromosynth-plugin), an AU/VST3 plugin running the Faust programs compiled to WebAssembly with one wasmtime instance per voice, also ported to WebCLAP with bit-identical output, and from [Strudel](https://strudel.cc) patterns by [strudel-faust](https://github.com/synth-is/kromosynth-composing/tree/main/packages/strudel-faust), built on faustwasm, where the note length and per-note slider values come from the pattern. The Faust substrate is recent and still in progress.

### [lcrmeter.dsp](https://github.com/twonoise/lcrmeter.dsp)

[lcrmeter.dsp](https://github.com/twonoise/lcrmeter.dsp) by twonoise (MIT) is an LCR meter, which measures inductance, capacitance and resistance, made of a Linux PC, its sound card, two resistors and a Faust program. The program is compiled to an LV2 plugin and run in Carla with JACK: it sends a test signal through the headphone output, measures what comes back on the line input across the device under test, and shows the result on its displays, after an open-circuit and reference-resistor calibration. Its author also wrote [schmitt_trigger.dsp](https://github.com/twonoise/schmitt_trigger.dsp), a Faust LV2 Schmitt trigger to recover data from old computer tapes.

### [Live concatenative granular processing](https://github.com/dariosanfilippo/concatenative_granulation)

<a href="https://github.com/dariosanfilippo/concatenative_granulation"><img width="40%" class="mx-auto d-block" src="img/concatenative-granular.png"></a>

This algorithm addresses signal discontinuity and concatenation artefacts in real-time granular processing with rectangular windowing. By combining zero-crossing synchronicity, first-order derivative analysis, and Lagrange polynomials, we can generate streams of uncorrelated and non-overlapping sonic fragments with minimal low-order derivatives discontinuities.

The resulting open-source algorithm, implemented in the Faust language, provides a versatile real-time software for dynamical looping, wavetable oscillation, and granulation with reduced artefacts due to rectangular windowing and no artefacts from overlap-add-to-one techniques commonly deployed in granular processing.

### [Scale it](https://github.com/pavelhusa/Scaleit)

<div><a href="https://github.com/pavelhusa/Scaleit"><img width="45%" class="mx-auto d-block" src="img/ScaleIt.png"></a>  </div>

_Scale it_ is an open source program (written in graphical programming language Pure data and in Faust) that allows sonification of a signal distribution in real time. There are two different possibilities of sonification of the signal. One of the objects, tone, generates changes in pitch of a monophonic tone. The other object, chord, expresses the input value in width of polyphony.

_Scale it_ is being developed primarily for neurofeedback purposes. To allow straightforward and customizable instruments to carry sonic feedback about EEG activity in specific regions of the neocortex.

### [Sonification](https://github.com/face2Sato/Sonification)

<div><a href="https://github.com/face2Sato/Sonification"><img width="50%" class="mx-auto d-block" src="img/sonification.png"></a>  </div>

This study has been developed as a proof-of-concept for data pattern sonification. We've implemented data pattern sonification using FM synthesis coded in Faust. Air pollution data, which is temporal, is retrieved from the server and is done pattern mining. Then pattern data sonification is done.

### [The Spatbox](https://hal.science/hal-03781074/document)

<div><a href="https://hal.science/hal-03781074/document"><img width="40%" class="mx-auto d-block" src="img/spatbox.jpg"></a> </div>

The Spatbox is an interface to intuitively generate 3D trajectories and to spatialize them in real-time on a loudspeaker array with Ambisonics, developed by [Pierre Lecomte](https://cv.hal.science/pierre-lecomte). Each trajectory is described by a parametric curve, where each of the coordinates varies according to a configurable LFO. Depending on the LFO parameters, many trajectories can be generated. The implementation is done in Faust and the project has [been presented](https://www.youtube.com/watch?app=desktop&v=naxXtvsIyNI) at [PAW 2022](https://paw.grame.fr/2022/) and in this [SMC 2022 paper](https://hal.science/hal-03781074/document).

### [Trombone Simulator](https://nuchi.github.io/trombone/)

<div><a href="https://nuchi.github.io/trombone/"><img width="60%" class="mx-auto d-block" src="img/trombone.jpg"></a>  </div>

This simulator is a physical model of a trombone. Physical models of the lips, mouthpiece, slide, and bell are digitally simulated. The controls are listed at the top. The main controls are to move the cursor (or your finger on a touch device) left and right on the picture to adjust the embouchure, and up and down to extend and retract the slide. The diagonal colored lines are a guide to where the resonances are: playing over a resonance means that the embouchure and slide length are matched. Playing over white space means that one is between resonances and the note quality won't be as good. The big gray wedge on the upper right indicates that the resonances are very close together there. The vertical dashed lines indicate the rough locations of B-flat (thick lines) and F (thin lines). Other notes are unmarked, and likewise the slide positions. (Just like on a real trombone!) The off-key resonances (7th, 11th, 13th, and 14th) are marked in red. The g and f keys can be used to growl and flutter-tongue, respectively.

The audio simulation is written in Faust, which conveniently compiles to WebAssembly and a Web Audio API wrapper. The overall approach used was a digital waveguide model, as described in J. O. Smith III's Digital Waveguide Theory. The lips and bell are adapted from F. Scott's masters thesis.

## Education

Courses, tutorials, workshops and teaching applications.

### [AmStramGrame](https://www.amstramgrame.fr/en/)

<div><a href="https://www.amstramgrame.fr/en"><img width="70%" class="mx-auto d-block" src="img/amstramgrame.png"></a>  </div>

An arts and sciences educational project (STEAM), bringing together services and resources for the educational community. It aims at making abstract scientific concepts more tangible and concrete through musical creation and computer programming.

The [Gramophone](https://www.amstramgrame.fr/gramophone/about/) is an audio device/musical instrument specifically designed for the AmStramGrame project. Its various sensors and controllers (e.g., accelerometer, gyroscope, light sensor, etc.) make it react to the user's gestures. Its rechargeable battery offering approximately five hours of autonomy and its powerful speaker make it independent from any computer, bringing it closer to traditional acoustic musical instruments.

DSP programs are [coded in Faust](https://www.amstramgrame.fr/gramophone/programs/). Additional examples can be found in [GramoCollection](https://github.com/CesarChaussinand/GramoCollection).

### [Audiolab](https://github.com/hrtlacek/audiolab)

A docker based DSP learning/Experimentation environment including:

- Jupyter lab
- FAUST
- python 3.7 (at the moment. Depends on miniconda3 docker image)
- FAUSTpy to run FAUST code inside jupyter
- faustWidgets (to interactively control FAUST code )
- librosa (for MIR and feature extraction)
- scipy, pandas, numpy for general data science
- sox (encoding, batch processing etc)
- ffmpeg (encoding batch processing etc)
- seaborn (more beautiful plots)
- latex TODO (for exporting jupyter notebooks)

### [Designing DSP](https://dsp.materialize.fun/)

<div><a href="https://dsp.materialize.fun/"><img width="50%" class="mx-auto d-block" src="img/designing-dsp.jpg" alt="The Fire &amp; Crackling demonstration of Designing DSP, with its intensity, density, pitch and gain sliders"></a> </div>

[Designing DSP](https://dsp.materialize.fun/) by [P.A.T.H.](https://materialize.fun) (MIT) is a set of 40 interactive sound-design demonstrations, a work in progress, after the procedural audio techniques of Andy Farnell's _Designing Sound_ (MIT Press, 2010): synthesis techniques, DSP concepts such as aliasing and masking, then telephones, alarm bells and sirens, bouncing balls and breaking glass, fire, rain and wind, motors and helicopters, footsteps and explosions. Each demonstration is a self-contained page with sliders and its Faust source, shown and copyable, compiled with `faust -lang wasm` to a WebAssembly module of a few kilobytes: no server and no samples.

### [DSPDemo-Web](https://boux.github.io/DSPDemo-Web/)

<div><a href="https://boux.github.io/DSPDemo-Web/"><img width="60%" class="mx-auto d-block" src="img/dspdemo-web.jpg" alt="The reverberation module of DSPDemo-Web: the audio source, the controls of a Schroeder reverb, a spectrum and an oscilloscope"></a> </div>

[DSPDemo-Web](https://boux.github.io/DSPDemo-Web/) by [Boux](https://github.com/Boux) (GPL-3.0, [source](https://github.com/Boux/DSPDemo-Web)) rewrites for the web [DSPDemo](https://github.com/belangeo/dspdemo), Olivier Bélanger's application for exploring audio signal processing techniques, so that it runs on any device. Its effects are Faust programs compiled to WebAssembly by a script: distortion, phaser, fixed and variable delays, a vocoder, Freeverb, two Schroeder reverbs and a feedback delay network.

### [Faust Pedal Kit](https://joe-heffer.github.io/faust-pedalkit/)

<div><a href="https://joe-heffer.github.io/faust-pedalkit/"><img width="55%" class="mx-auto d-block" src="img/faust-pedal-kit.jpg" alt="Faust Pedal Kit effect designer in the browser: Input, Gain, Waveshaper, low-pass Filter and Output blocks wired in a chain, with Code and Export buttons"></a> </div>

[Faust Pedal Kit](https://joe-heffer.github.io/faust-pedalkit/) by Joe Heffer ([repository](https://github.com/Joe-Heffer/faust-pedalkit), MIT) is a workshop for designing guitar and bass effects in Faust. Each effect is compiled to native Linux LV2, VST3 and CLAP plugins and checked by offline measurement tests, and the same Faust code runs in a [browser demo](https://joe-heffer.github.io/faust-pedalkit/demo/). Some effects are clean-room models of classic pedals, documented in circuit notes and used to calibrate the measurement tools; the others are original or circuit-inspired designs, such as a bass distortion that keeps the low band clean or an overdrive with a bias-shift control the original circuit lacks. Downloads with an installer are published. His [Stemma](https://github.com/Joe-Heffer/stemma) (MIT) is command-line tooling that lets an AI agent produce music from a written brief, with no DAW: among its renderers, Faust synthesizers are compiled with a C++ architecture of the project that plays each note of a part on its own instance, offline.

### [GameLAN](https://github.com/grame-cncm/GameLAN)

<div><a href="https://github.com/grame-cncm/GameLAN"><img width="25%" class="mx-auto d-block" src="img/Gamelan.png"></a>  </div>

GameLAN is a set of musical applications designed by [Grame](https://www.grame.fr), National Center of Musical Creation. They are based on [Faust technology](https://faust.grame.fr/) and have been designed to be played using only the movements of the smartphone. No musical prerequisite, only your gestures will make you a musician!

### [Guide de la synthèse sonore](https://sebastien-clara.github.io/guide_de_la_synthese_sonore/index.html)

<a href="https://sebastien-clara.github.io/guide_de_la_synthese_sonore/index.html"><img width="60%" class="mx-auto d-block" src="img/guide-clara.png"></a>

By [Sebastien Clara](https://sebastienclara.wordpress.com/). In this guide, I try to demystify how sound synthesis works. To do so, I present the fundamental principles of sound synthesis. I accompany these explanations with small sound applications that you can manipulate in your web browser and thus, you will be able to notice the impact of a parameter on the sound.

Most of the sound examples are written in Faust and run in the web pages. This guide is currently only in french.

### [Phrasing Dojo](https://cellish.github.io/phrasing-dojo/)

<div><a href="https://cellish.github.io/phrasing-dojo/"><img width="60%" class="mx-auto d-block" src="img/phrasing-dojo.jpg" alt="Phrasing Dojo showing a score for a cello listening exercise"></a> </div>

[Phrasing Dojo](https://cellish.github.io/phrasing-dojo/) by [jun](https://github.com/cellish) (source available, [source](https://github.com/cellish/phrasing-dojo)) is a browser tool for practising expressive phrasing through scores and listening comparisons. Its cello voice, `cello.dsp`, adapts `violinModel` from `physmodels.lib` to the cello range, adds body and open-string resonance, and runs in the browser as WebAssembly.

### [Plucked, Struck, Blown](https://github.com/drishans/plucked-struck-blown)

<div><a href="https://github.com/drishans/plucked-struck-blown"><img width="60%" class="mx-auto d-block" src="img/plucked-struck-blown.jpg" alt="Three spectrograms of a plucked string: the target recording, the resynthesized fit of the physical model, and the residual the model cannot reproduce"></a> </div>

[Plucked, Struck, Blown](https://github.com/drishans/plucked-struck-blown) by [Drishan Sarkar](https://drishan.com) (MIT) is a set of three physical-modelling instruments written in Faust, about sixty lines each, and described in a series of [articles](https://drishan.com/writing/three-instruments-in-faust/): a plucked wire in extended Karplus-Strong, with a pick-position comb and three all-pass filters for dispersion, a struck bar made of a nine-mode modal bank with free-free ratios, and a blown pipe, a jet-bore waveguide after Perry Cook's slide flute. The `.dsp` files are compiled with faustwasm twice: in Node, to render from scored recipes the deterministic 24-bit pieces of the author's [sound gallery](https://audio.drishan.com), and as AudioWorklet modules of about 9 KB for a browser workbench served locally. Scripts measure the tuning and decay times of the models, and a last stage fits a bank of damped sinusoids to a recording of the bar on a GPU, by gradient descent, to recover its modes.

### [Synth School](https://github.com/eetu-n/synth-school)

<div><a href="https://github.com/eetu-n/synth-school"><img width="55%" class="mx-auto d-block" src="img/synth-school.jpg" alt="Synth School lesson Adding more sines: the lesson text beside a Harmonic Range slider and an oscilloscope showing a sawtooth built from harmonics"></a> </div>

[Synth School](https://github.com/eetu-n/synth-school) by [Eetu Närhi](https://github.com/eetu-n) ([source](https://github.com/eetu-n/synth-school)) is an interactive web platform for learning sound synthesis, built with SvelteKit: lessons and tutorials with playable demonstrations, and a modular learning path where modules are connected with patch cables. Its sound comes from thirteen Faust programs compiled to WebAssembly, among them a sine synthesizer, additive harmonics, a subtractive synthesizer, a filter demonstration, noise, a resampling oscillator and a master mixer.

## Archive

Projects whose page has disappeared, kept here with a link to an archived copy when one exists.

- **Ambisonic.xyz**, a binaural web player for first-order Ambisonics recordings, with Faust decoders compiled to WebAssembly: [archived copy](http://web.archive.org/web/20250806055535/http://ambisonic.xyz/) (site gone in 2025).
- **Dynamic PedalBoard**, a guitar pedal board for the browser from the WASABI project at Université Côte d'Azur (Michel Buffa and others, Web Audio Conference 2018), whose Web Audio plugins included Faust effects such as the Zita reverb, GreyHole and pitch shifters: its [page](https://wasabi.i3s.unice.fr/dynamicPedalboard/) still opens but no longer shows its plugins or pedal board, as it relied on HTML Imports, which current browsers have dropped ([source](https://github.com/guizmo2000/TER-Pedalboard-creation/tree/dynamicLoading), [archived copy](http://web.archive.org/web/20220308033259/https://wasabi.i3s.unice.fr/dynamicPedalboard/)).
- **Greek Freq** by +/Minus, an Audio Unit and VST3 filter plugin whose engine was a single Faust program: repository deleted in 2026, no archived copy.
- **Joué Music Instruments**, the Joué Play expressive MIDI controller, part of whose audio effects were coded in Faust: [archived copy](http://web.archive.org/web/20250209205822/https://jouemusic.com/en) (the company closed at the end of 2024).
- **Sonular** by BenDS1984, a modular DAW for the browser whose modules were Faust programs compiled to WebAssembly and run in one AudioWorklet: [archived copy](http://web.archive.org/web/20261116220126/https://sonular.app/) (site and repository gone in December 2026). The same author's [Project X](https://github.com/BenDS1984/ProjectX), an Android synthesizer whose sound engine is a Faust program, is still online.
