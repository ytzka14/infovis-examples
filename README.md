# Information Visualization Examples

A comprehensive collection of interactive examples for learning JavaScript, React, and D3.js concepts used in information visualization. This repository contains hands-on examples designed for university-level information visualization courses.

## 🚀 Quick Start

### Prerequisites
- **Node.js** (version 16 or higher)
- **Yarn** package manager

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd infovis-examples
   ```

2. **Install dependencies:**
   ```bash
   yarn
   ```

3. **Start the development server:**
   ```bash
   yarn dev
   ```

4. **Open your browser** and navigate to `http://localhost:5173`

## 📚 Learning Path

This repository is structured as a progressive learning experience with three main categories:

### 1. **JavaScript Examples**
Basic DOM manipulation and JavaScript fundamentals:
- **Example 1**: Changing HTML content dynamically
- **Example 2**: Modifying CSS styles with JavaScript

### 2. **React Basics**
Core React concepts for building interactive UIs:
- **Components**: Basic component structure and composition
- **Props**: Passing and using data between components
- **States**: Managing component state with `useState`
- **useRef & useEffect**: DOM references and side effects

### 3. **D3.js Examples**
Data visualization with D3.js:
- **SVG Basics**: Interactive SVG element creation and manipulation
- **Data Join**: Understanding D3's enter/exit pattern with color queue management
- **Scatterplot**: Advanced visualization with scaling, axes, and transitions

## 🛠️ Technical Stack

- **React 18** with TypeScript
- **D3.js** for data visualization
- **Vite** for fast development and building
- **React Router** for client-side navigation
- **ESLint** for code quality

## 📖 How to Use

1. **Start with JavaScript Examples** to understand DOM manipulation basics
2. **Progress to React Basics** to learn component-based architecture
3. **Advance to D3.js Examples** for data visualization techniques

Each example includes:
- Interactive controls to modify behavior
- Reset buttons to return to initial states
- Code explanations and educational context
- Visual feedback for learning reinforcement

## 🎓 For Students

This repository is designed for hands-on learning. You are encouraged to:

- **Experiment freely** with all interactive controls
- **Read the code** to understand implementation details
- **Modify examples** to test your understanding
- **Use reset buttons** to start fresh experiments

## 🔧 Development

### Available Scripts

- `yarn dev` - Start development server
- `yarn build` - Build for production
- `yarn preview` - Preview production build
- `yarn lint` - Run ESLint

### Project Structure

```
src/
├── pages/
│   ├── javascript/          # JavaScript examples
│   ├── react-basics/        # React concept examples
│   └── d3/                  # D3.js visualization examples
├── App.tsx                  # Main navigation page
└── main.tsx                 # App entry point with routing
```

---

*Built for Information Visualization and Visual Analytics (M1522.000500), Seoul National University*

*By Min Hyeong Kim, SNU HCIL*

*Updated for 2025 Fall Semester*

---

# Using LLMs for Information Visualization Development (Written by Claude)

This guide provides best practices for using Large Language Models (LLMs) like Claude, ChatGPT, or GitHub Copilot effectively in your information visualization coursework. LLMs can be powerful learning and development tools when used thoughtfully.

## 🎯 Learning-First Approach

### ✅ Use LLMs to Enhance Learning
- **Explain concepts**: Ask for explanations of D3.js patterns, React hooks, or JavaScript concepts
- **Code review**: Have the LLM explain existing code line-by-line
- **Debug assistance**: Get help understanding error messages and debugging strategies
- **Alternative approaches**: Ask for different ways to solve the same problem

### ❌ Avoid Learning Shortcuts
- Don't just copy-paste code without understanding
- Don't skip reading documentation because "AI knows everything"
- Don't rely solely on LLM explanations without testing and experimenting

## 🚀 Effective Prompting Strategies

### 1. **Context-Rich Prompts**
Instead of: *"Make a bar chart"*

Try: *"I'm learning D3.js data joins. Help me create a bar chart that demonstrates enter/exit/update patterns using this data: [data]. I want to understand how data binding works."*

### 2. **Specific Technical Requests**
```
I have a React component that uses useEffect to create D3 visualizations. 
The component is re-rendering unnecessarily. Can you explain:
1. Why this might be happening
2. How to optimize it
3. Best practices for D3 + React integration
```

### 3. **Learning-Oriented Questions**
- "Explain the difference between D3 scales and CSS transforms"
- "What are the trade-offs between different React state management patterns?"
- "How does SVG coordinate system work and why does it matter for visualization?"

## 📊 Information Visualization Specific Guidance

### Working with D3.js
When asking for D3 help, always specify:
- **D3 version** (this project uses D3 v7)
- **Data structure** you're working with
- **Desired interaction** or animation
- **Browser compatibility** needs

**Example prompt:**
```
I'm using D3 v7 with React. I have an array of objects like:
[{name: "A", value: 10}, {name: "B", value: 20}]

I want to create a scatterplot with smooth transitions when data updates.
Can you show me the enter/exit/update pattern and explain each part?
```

### React + Visualization Integration
Common challenges to ask about:
- Managing D3 with React lifecycle
- When to use refs vs state
- Handling responsive visualizations
- Performance optimization for large datasets

### Data Processing
- Ask for help with data cleaning and transformation
- Request explanations of data structures for different chart types
- Get assistance with scale domain/range calculations

## 🛠️ Technical Commands & Setup

### Development Commands
```bash
# Start development server
yarn dev

# Install new packages
yarn add package-name

# Type checking (if using TypeScript)
yarn tsc --noEmit

# Linting
yarn lint
```

### Useful Prompts for Technical Issues
```
My Vite development server won't start. Here's the error: [error message]
What might be causing this?

I'm getting a TypeScript error: [error]. I'm trying to [describe what you're doing].
How should I fix this?

My D3 transitions aren't working smoothly. Here's my code: [code]
What might be wrong?
```

## 🎨 Code Pattern Library

### Common Patterns in This Codebase

1. **D3 + React Integration**
```javascript
const MyComponent = () => {
  const svgRef = useRef();
  
  useEffect(() => {
    const svg = d3.select(svgRef.current);
    // D3 code here
  }, [dependencies]);
  
  return <svg ref={svgRef}></svg>;
};
```

2. **Interactive Controls**
```javascript
const [parameter, setParameter] = useState(initialValue);

// In JSX:
<input 
  type="range" 
  value={parameter} 
  onChange={(e) => setParameter(e.target.value)} 
/>
```

3. **Data Join Pattern**
```javascript
const update = svg.selectAll('.element').data(data);
update.exit().remove();
update.enter().append('element').merge(update)
  .attr('property', d => d.value);
```

### When to Ask for Pattern Help
- "Show me the standard D3 + React pattern for this codebase"
- "How should I structure interactive controls following this project's conventions?"
- "What's the best way to handle data updates in this React + D3 setup?"

## 📚 Learning Strategies

### 1. **Incremental Understanding**
- Start with small modifications to existing examples
- Ask LLMs to explain each change you make
- Build complexity gradually

### 2. **Code Archaeology**
- Use LLMs to understand existing code: *"Explain what this function does line by line"*
- Ask about design decisions: *"Why is this code structured this way?"*
- Understand alternatives: *"What are other ways to accomplish this?"*

### 3. **Concept Mapping**
Ask LLMs to help you understand relationships:
- "How do React hooks relate to D3's data binding?"
- "What's the connection between SVG attributes and D3 scales?"
- "How do CSS transforms differ from D3 transitions?"

## 🤝 Best Practices for LLM Collaboration

### Do:
- **Test everything**: Always run and test LLM-generated code
- **Ask for explanations**: Don't just accept solutions, understand them
- **Iterate**: Use LLMs for back-and-forth refinement
- **Cross-reference**: Check LLM answers against official documentation

### Don't:
- **Blindly trust**: LLMs can make mistakes, especially with newer libraries
- **Skip exploration**: Don't let AI prevent you from experimenting
- **Ignore errors**: Use LLMs to help debug, don't just ask for new code

### Example Iterative Workflow:
1. "Help me create a basic bar chart with D3"
2. *[Test the code, notice issues]*
3. "The bars aren't showing up. Here's what I have: [code]. What might be wrong?"
4. *[Fix the issue, want to enhance]*
5. "Now I want to add smooth transitions when data changes. How can I modify this?"

## 🎓 Academic Integrity

### Appropriate Use:
- Learning and understanding concepts
- Debugging and troubleshooting
- Exploring alternative approaches
- Code review and optimization suggestions

### Document Your Process:
- Note when you used LLM assistance
- Explain what you learned from the interaction
- Show your own modifications and improvements
- Demonstrate understanding through your own variations

### Example Documentation:
```
// Used Claude to understand D3 data joins pattern
// Modified the original suggestion to work with our data structure
// Added error handling based on class requirements
```

## 🔧 Common Issues & Solutions

### D3 + React Problems
**Issue**: "useEffect running on every render"
**Ask**: "Why might useEffect run infinitely? Here's my dependency array: [deps]"

**Issue**: "D3 selections not finding elements"
**Ask**: "D3 select() returns empty. Here's my JSX and D3 code. What's wrong?"

### Data Visualization Challenges  
**Issue**: "Scale domain/range confusion"
**Ask**: "Explain D3 scales with a simple example. What's the difference between domain and range?"

**Issue**: "Transitions not working"
**Ask**: "My D3 transitions aren't smooth. Here's my code. What makes transitions work properly?"

## 🌟 Advanced Tips

### For Complex Visualizations:
- Break down requests into smaller, manageable pieces
- Ask for architectural advice before coding
- Request performance considerations upfront
- Get help with responsive design patterns

### For Debugging:
- Provide complete error messages and relevant code
- Describe what you expected vs. what happened
- Ask for debugging strategies, not just fixes
- Request explanations of browser dev tools usage

---

**Remember**: LLMs are powerful learning accelerators, not learning replacements. Use them to understand concepts deeper, explore alternatives, and build better mental models of information visualization development.

*Happy coding and learning! 🚀*
