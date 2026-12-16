# Buckley Institute of Science and Engineering

## Chemistry from the ground up

Choose a learner and press **Start lesson 1**. Try pushing the upside-down cup into water, then tilt it. Explain where the bubbles came from before answering the check. **Continue lesson** picks up the course on the same device and browser.

Each unit has six lessons, a model to explore, extra practice and one challenge. Open any unit to revisit a prerequisite. Units 1–6 build from observations to atoms and bonds. Units 7–12 introduce chemical calculations, reactions, energy and equilibrium. Units 13–18 introduce organic structures, mechanisms and evidence for identifying an unknown. The checks track progress through an introductory survey. College proficiency also requires extended problem solving, feedback and supervised labs.

Run `node course-test.cjs` to check lesson fields, answer choices, model rendering, vocabulary and practice generation. The course content lives in `dist/course-data.js` and `dist/chem-terms.js`. The interface, models and exercises use `chemistry.js`, `chemistry.css`, `models.js` and `practice-course.js`.

## Laboratory 001 · Mass, Volume & Density

[Open Laboratory 001 in your browser](https://chiokebuckley-art.github.io/Science/chemical-engineering/dist/) · No sign-in required. Progress stays in this browser on this device.

Open `dist/index.html` in a current browser. No build, registration, API key, or external libraries are required. For reliable local storage and testing, run the following in the project directory and open http://localhost:8000.

```sh
python3 -m http.server 8000 --directory dist
```

Run the automated checks with Node 20 or later.

```sh
node test.cjs
```

### First experiments
 
Choose **Pack the moon rover** from the course map and then **Start mission** for a five-step introduction. Pack the moon rover, check each answer, and use **Read aloud** on supported devices. **Continue mission** resumes the saved step for the current learner. **Free lab** opens the full 3D experiment. Switch profiles using the learner name in the header.

- Select **Experiment** for the five guided trials. Each starts with a fresh 1 m³ aluminum sample. A trial saves the prediction and outcome. Add a conclusion before closing.
- To experiment manually, enter 2 in Length and press Enter. At fixed mass the sample becomes hypothetical. Its new density is 1,350 kg/m³. Reset and turn on Cube lock before repeating to get 337.5 kg/m³.
- Pick **Fixed volume** to change mass or replace aluminum with gold. Under **Fixed mass**, replacing a sample resizes it instead.
- Change units in **Controls → Units**. The viewport **Units** toggle draws subdivisions. The formula steps use coherent SI inputs so every cancellation is valid. The input steppers change by ten percent. Sliders scale relative to their starting values and recenter on release.
- Drag to orbit, pinch or scroll to zoom, and use two fingers or Shift-drag to pan. The ruler shows scale at the center. The grid and framing adapt to the sample. Compare uses a common scale for both objects.
- For young learners, choose **Level 1** and **Lessons → Share mass**. Count one group before changing the number of boxes. For unit conversion select **Unit cancellation**. Tap or drag the fractions, then tap one again to invert it.
- Select the round profile initial to add a learner. Progress is browser-local and separate by profile. Use Notebook to save a trial, restore it, or download JSON or CSV. Exports are for analysis. There is no import or device sync.
- See [validation and limitations](VALIDATION.md) and [references](REFERENCES.md).

### Project structure

| File in dist | Responsibility |
| --- | --- |
| index.html, style.css | Layout, responsive views, themes |
| engine.js | Material data, SI units, constraints, graph functions |
| scene.js | World coordinates, camera projection, lighting, texture and input |
| app.js | Controls, equation stages, graph rendering, view state |
| learn.js | Construction, sharing, conversion, motion, comparison |
| study.js | Profiles, trial recording, exports, skill practice |
| dictionary.js | Word and symbol entries, in-place definitions |

New experiments can reuse the SI engine, camera helper, dictionary and browser profiles. The scripts load in dependency order as classic JavaScript so the local version works without a bundler. Keep new profile fields backward compatible with the buckley001 storage key.
