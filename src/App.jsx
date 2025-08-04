// Import necessary tools
import { useState } from 'react';
import React, { Component } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

// --- Class Component: AutoSlider ---
class AutoSlider extends Component {
  constructor() {
    super();
    this.state = {
      index: 0,
      slideCount: 3,
    };
    this.autoSlide = this.autoSlide.bind(this);
    this.slideRef = null;
  }

  componentDidMount() {
    this.interval = setInterval(this.autoSlide, 3000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  autoSlide() {
    let nextIndex = (this.state.index + 1) % this.state.slideCount;
    this.setState({ index: nextIndex });

    if (this.slideRef) {
      this.slideRef.style.transform = `translateX(-${nextIndex * 100}vw)`;

    }
  }

  render() {
    const { index } = this.state;

    return (
      <>
        <header>
          <div className='logo'>Sliding Page - Slide {index + 1}</div>
        </header>

        <section>
          <div className='slider'>
            <div className='slides' ref={(el) => (this.slideRef = el)}>
              <div className='slide'>
                <img src="/images/1.jpg" alt="Slide 1" />
              </div>
              <div className='slide'>
                <img src="/images/2.jpg" alt="Slide 2" />
              </div>
              <div className='slide'>
                <img src="/images/3.jpg" alt="Slide 3" />
              </div>
            </div>
          </div>
        </section>

        <footer>
          Copyright @ 2025. All rights reserved.
        </footer>
      </>
    );
  }
}

// --- Functional Component: Main App ---
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <h1>Vite + React</h1>

      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>Edit <code>src/App.jsx</code> and save to test HMR</p>
      </div>

      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>

      {/* Include the image slider */}
      <AutoSlider />
    </>
  );
}

export default App;
