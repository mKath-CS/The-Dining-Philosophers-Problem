# The Dining Philosophers Problem

A bilingual, interactive lab for exploring synchronization, shared resources, and deadlock in operating systems.

**Live demo:** [mkath-cs.github.io/The-Dining-Philosophers-Problem](https://mkath-cs.github.io/The-Dining-Philosophers-Problem/)

## About

This project turns the classic Dining Philosophers Problem into a visual simulation. Watch philosophers request shared spoons, compare synchronization strategies, and observe how circular waiting can lead to deadlock.

The interface supports Arabic and English, adapts to desktop and mobile screens, and remembers the selected language after a page refresh.

## Features

- Configure the number of philosophers and simulation speed.
- Run, pause, reset, or advance the simulation one step at a time.
- Click a philosopher to make them request resources.
- Trigger and inspect deadlock and its circular wait cycle.
- Compare four approaches: Naive, Asymmetric/Resource Hierarchy, Arbitrator (`N−1`), and atomic acquisition with a Monitor.
- Follow philosopher states, moving spoons, wait metrics, the event log, and algorithm-specific pseudocode.
- Get state-aware hints from an interactive dinosaur companion.

## How to Use

1. Open the [live simulation](https://mkath-cs.github.io/The-Dining-Philosophers-Problem/).
2. Choose an algorithm, philosopher count, and simulation speed.
3. Start the simulation or use single steps to follow each resource request.
4. Trigger deadlock to inspect the circular wait, then try another algorithm to break the cycle.

## Run Locally

The project uses plain HTML, CSS, and JavaScript. It requires no libraries or build step.

From the project directory, start a local server:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

## Built With

- HTML
- CSS
- Vanilla JavaScript
- SVG
