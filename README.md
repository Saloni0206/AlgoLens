# AlgoLens

**AlgoLens** is an interactive Data Structures and Algorithms visualization platform designed to make complex algorithms easier to understand through step-by-step visual execution.

Instead of learning algorithms only from code or pseudocode, AlgoLens allows users to observe how data structures and algorithm states change during execution.

## Features

- Interactive algorithm visualizations
- Step-by-step execution
- Graph traversal visualization
- Shortest-path algorithms
- Minimum spanning tree algorithms
- Sorting algorithms
- Tree and linked-list visualization
- Backtracking and recursion visualization
- Graph connectivity and network-flow demonstrations
- Interactive inputs for supported algorithms

## Algorithms & Data Structures

### Graph Traversal
- Breadth-First Search (BFS)
- Depth-First Search (DFS)

### Shortest Path
- Dijkstra's Algorithm
- Bellman-Ford Algorithm

### Minimum Spanning Tree
- Kruskal's Algorithm
- Prim's Algorithm

### Connectivity
- Connected Components
- Strongly Connected Components (Tarjan's Algorithm)
- Weakly Connected Components

### Network Flow
- Edmonds-Karp
- Ford-Fulkerson
- Minimum Cut

### Sorting
- Bubble Sort
- Selection Sort
- Insertion Sort
- Heap Sort
- Merge Sort
- Quick Sort

### Trees
- Binary Search Tree
- BST insertion
- BST deletion
- BST search

### Linked Lists
- Singly Linked List
- Doubly Linked List
- Insertion
- Deletion
- Search
- Reversal

### Other Algorithms

- Binary Search
- N-Queens Backtracking
- Graham Scan for Convex Hull
- Sieve of Eratosthenes
- Recursion Tree Visualization
- Game of Life
- Turing Machine demonstrations

## Tech Stack

- Next.js
- React
- JavaScript
- Tailwind CSS
- React Flow
- shadcn/ui
- Lucide React

## Project Structure

```text
AlgoLens
│
├── public/
│   └── images/
│
├── src/
│   ├── app/
│   │   ├── graph/
│   │   ├── shortest-path/
│   │   ├── mst/
│   │   ├── connectivity/
│   │   ├── network-flow/
│   │   ├── bst/
│   │   ├── linked-list/
│   │   ├── sorting/
│   │   └── ...
│   │
│   ├── components/
│   └── lib/
│
├── package.json
└── next.config.mjs
```

## Running Locally

Make sure Node.js and npm are installed.

Clone the repository:

```bash
git clone https://github.com/Saloni0206/AlgoLens.git
```

Enter the project:

```bash
cd AlgoLens
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Development Roadmap

AlgoLens is being extended with additional features focused on algorithm learning and analysis, including:

- Live internal data-structure state visualization
- Algorithm execution statistics
- Algorithm comparison mode
- Improved step-by-step explanations
- Enhanced user-controlled execution
- Additional DSA visualizations

## Open-Source Attribution

AlgoLens is based on and extends the open-source **AlgorithmVisualizer** project originally created by **Mohammad Tamimul Ehsan**.

The original project is distributed under the MIT License.

This version is being modified and extended with new branding, interface improvements, additional functionality, and educational features.

The original copyright and MIT license notice are preserved in the `LICENSE` file.

## License

This project contains software originally distributed under the MIT License. See the `LICENSE` file for the applicable copyright and permission notice.