# Campus Connect

How cheaply can you connect ten buildings to one Data Center? Pick cable routes on the campus map and compare your design with a minimum spanning tree computed by Kruskal’s algorithm.

## Run it in a browser

Choose **Code** and **Download ZIP** on GitHub. Extract the entire folder, then open `index.html` in a current version of Chrome, Edge, Firefox, or Safari. Leave the `src` and `fonts` folders beside it. The app runs locally without a server, package installation, or sign-in.

## Try the simulator

- **Challenge** gives you a $30,000 budget. Select a price to add a cable, then select it again to remove it. A check means the building has a path to the Data Center. Use **List** for a keyboard-friendly view of the same routes.
- **Kruskal’s solver** lets you play, pause, and step through the decisions. When an edge would close a cycle, the solver shows the existing path between its endpoints.
- **Experiment** lets you edit a price, close a route, or change the budget. Changes stay in the current tab until you reload. Try increasing the Library to Data Center cable from $1,200 to $6,000.

For a quick demonstration, open **How it works**, choose **Load example**, and confirm. Select **Compare with Kruskal**, then **Show the steps**. At step three, the $1,600 cable would close a triangle, so the running cost stays at $2,700.

## Why nine cables?

Buildings are vertices, two-way cable routes are edges, and prices are weights. Kruskal’s algorithm considers open edges in order of increasing price. It accepts an edge only if it joins two different groups. Each accepted edge reduces the group count by one, so going from ten groups to one takes nine edges. If there are no eligible edges left and multiple groups remain, a spanning tree is impossible.

| Default example | Cables | Cost |
| --- | ---: | ---: |
| Connected example plan | 13 | $28,500 |
| Minimum spanning tree | 9 | $19,500 |
| Savings | 4 | $9,000 (31.58%) |

The campus and prices are fictional. The model minimizes installation cost. It leaves out bandwidth, maintenance, and backup links.

## Source and tests

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Browser entry point |
| [src/campus.js](src/campus.js) | Building coordinates and route prices |
| [src/graph.js](src/graph.js) | Connectivity, cycles, Kruskal’s algorithm, and savings |
| [src/state.js](src/state.js) | Manual choices, undo, edits, and budget |
| [src/map.js](src/map.js) | Interactive SVG map and route list |
| [tests](tests/) | Automated checks and independent enumeration |

With Node.js 22 or newer, run `node --test` from the project folder. The tests independently enumerate all 92,378 possible nine-edge selections. Of those, 11,880 connect all ten buildings and exactly one costs $19,500.

Run `node build.js` to create an optional one-file copy at `dist/Campus-Connect.html` with all assets embedded. The web version serves the source files directly.

DM Sans is bundled under the [SIL Open Font License](fonts/OFL.txt).
