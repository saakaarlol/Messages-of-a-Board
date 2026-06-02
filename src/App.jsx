import React, { Component } from "react";

class LifecycleDemo extends Component {
  constructor(props) {
    super(props);

    this.state = {
      messages: [
        "🚀 Welcome to the React Message Board!",
        "🔥 Learn React Lifecycle Methods Easily.",
        "💡 Keep Your Users Engaged With Dynamic Content.",
        "🎯 Build Interactive Applications With React.",
        "✨ Thanks For Visiting Our Platform!"
      ],
      currentIndex: 0
    };

    console.log("Constructor Called");
  }

  componentDidMount() {
    console.log("Component Mounted");

    this.intervalId = setInterval(() => {
      this.setState((prevState) => ({
        currentIndex:
          (prevState.currentIndex + 1) % prevState.messages.length
      }));
    }, 2000);
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.currentIndex !== this.state.currentIndex) {
      console.log(
        `Message changed to: ${
          this.state.messages[this.state.currentIndex]
        }`
      );
    }
  }

  componentWillUnmount() {
    console.log("Component Unmounted");
    clearInterval(this.intervalId);
  }

  render() {
    const { messages, currentIndex } = this.state;

    return (
      <div style={styles.container}>
        <h1 style={styles.heading}>Dynamic Message Board</h1>

        <div style={styles.messageBox}>
          <h2>{messages[currentIndex]}</h2>
        </div>

        <p>
          Current Message: {currentIndex + 1} / {messages.length}
        </p>
      </div>
    );
  }
}

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      showBoard: true
    };
  }

  toggleBoard = () => {
    this.setState({
      showBoard: !this.state.showBoard
    });
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <button
          onClick={this.toggleBoard}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            cursor: "pointer",
            marginBottom: "20px"
          }}
        >
          {this.state.showBoard
            ? "Hide Message Board"
            : "Show Message Board"}
        </button>

        {this.state.showBoard && <LifecycleDemo />}
      </div>
    );
  }
}

const styles = {
  container: {
    width: "500px",
    margin: "auto",
    padding: "20px",
    borderRadius: "10px",
    background: "#f5f5f5",
    boxShadow: "0 0 10px rgba(0,0,0,0.2)"
  },
  heading: {
    color: "#2c3e50"
  },
  messageBox: {
    marginTop: "20px",
    padding: "30px",
    background: "#3498db",
    color: "white",
    borderRadius: "10px",
    transition: "all 0.5s ease"
  }
};

export default App;
