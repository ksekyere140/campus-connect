# Campus Connect

MATH 1071 · Graphs and trees

Connect 10 campus buildings using 9 cables with no cycles. Stay within the fictional $30,000 budget.

## Run the project

Open [Campus-Connect-Basic.html](offline/Campus-Connect-Basic.html) on GitHub, select **Download raw file**, then open the saved HTML file in a browser. It works offline without installation.

To edit the source, choose **Code → Download ZIP**, extract the folder and open **index.html**. Keep the source folders together.

Select a price to add or remove a cable. A check means the building has a path to the Data Center. You can also use the List view.

## Try the Stadium example

Start with a reset map. Click each price once, in order.

| Step | Cable choices | Total | Buildings online |
| --- | --- | ---: | ---: |
| 1 | Connect the Data Center to the Library ($1,200), Arts Center ($1,500) and Student Union ($1,700). | $4,400 | 4 |
| 2 | Connect the Library to the Arts Center ($1,600). This closes a triangle. | $6,000 | 4 |
| 3 | Add Student Union–Science Hall ($2,400), Science Hall–Residence Hall ($2,000) and Student Union–Gym ($2,300). | $12,700 | 7 |
| 4 | Add Data Center–Music Hall ($2,100) and Music Hall–Engineering ($3,000). The Stadium is still offline. | $17,800 | 9 |
| 5 | Click Library–Arts Center ($1,600) again to remove it. | $16,200 | 9 |
| 6 | Connect Engineering to the Stadium ($3,300). | $19,500 | 10 |

Both steps 4 and 6 use nine cables. Only step 6 connects all ten buildings without a cycle. The winning plan leaves $10,500 in the budget.

A building is a vertex and a cable is an edge. A connected graph without cycles is a tree. A tree on 10 vertices has 10 − 1 = 9 edges. Simply counting nine cables cannot tell us whether every building is connected.

## Verification

The Data Center counts as online even with no cables. Each row starts from a reset map.

| Input | Cost | Online | Cycle | Win |
| --- | ---: | ---: | --- | --- |
| Three Data Center cables from step 1 | $4,400 | 4 | No | No |
| Those three plus Library–Arts Center | $6,000 | 4 | Yes | No |
| No cables | $0 | 1 | No | No |
| All 19 cables | $52,700 | 10 | Yes | No |

[Build log](Build-Log.md) · [Graph logic](src/graph.js) · [Tests](tests/graph.test.js)

## Development

Run `node --test` from the project root. After editing the app, run `node build.js` to refresh the single-file copy in `offline/`. Commit the refreshed file with the source changes.

DM Sans is included under the [SIL Open Font License](fonts/OFL.txt).
