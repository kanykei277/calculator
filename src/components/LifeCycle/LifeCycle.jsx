import React from "react";

export class LifeCycle extends React.Component {
    constructor() {
        super();
        this.state = {
            inputValue: 1,
            count: 0
        };
        console.log("constructor");
    }

    // Методы жизненного цикла (пока закомментированы)
    // componentDidMount() {}
    // componentDidUpdate() {}
    // shouldComponentUpdate() {}
    // componentWillUnmount() {}

    onPlus = () => {
        this.setState((prevState) => ({
            inputValue: prevState.inputValue + 1,
            count: prevState.count + 1
        }));
    };

    onMinus = () => {
        this.setState((prevState) => ({
            inputValue: prevState.inputValue - 1,
            count: prevState.count - 1
        }));
    };

    render() {
  return (
    <div style={{
      display: "flex",
      justifyContent: "center",   // по горизонтали
      alignItems: "center",       // по вертикали
      height: "100vh"             // 100% высоты экрана
    }}>
      <div>
        <button onClick={this.onPlus}>+</button>
        <div>{this.state.inputValue}</div>
        <h1>{this.state.count}</h1>
        <button onClick={this.onMinus}>-</button>
      </div>
    </div>
  );
}
    }