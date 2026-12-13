# Campus Connect | Build log

MATH 1071 · Graphs and trees

1. **Choose the math.** A building is a vertex and a cable is an edge. The goal is to connect every building without adding loops. Each cable has a sample cost, with a $30,000 budget for the whole campus.
2. **Simplify the design.** The first version also calculated the cheapest network. The revised challenge asks whether the player built a tree within budget. It does not need an optimization algorithm.
3. **Plan a check by hand.** The Library and Arts Center both have cables to the Data Center. Adding a third cable directly between them makes a triangle. It costs another $1,600 without connecting any new building. Removing that cable breaks the cycle.
4. **Test the math.** Check for a path to the Data Center from every building. When adding a cable, check whether its endpoints already have a path between them. If they do, the cable makes a cycle. A network with nine cables and a triangle left the Stadium disconnected.
5. **Test the working map.** Removed the $1,600 cable from the triangle and added the $3,300 cable from Engineering to the Stadium. The map showed all 10 buildings connected with 9 cables, no cycles and a total of $19,500. This is one valid solution within budget.

6. **Check the four verification cases.** The automated tests now compare the cost, reachable buildings, cycle status and win status for the [four example inputs](README.md#verification).
7. **Package the game.** The single-file download includes the map, scripts, styles and fonts. Its contents match the HTML packaged in the project ZIP.

ChatGPT Codex assisted with the code, testing, build log and recorded demonstration.
