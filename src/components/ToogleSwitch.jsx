import React, { Component } from "react";

export default class ToogleSwitch extends Component {
  //here i init the isToggle state
  constructor(props) {
    super(props);
    this.state = { isToggled: false };

    this.handleClick = this.handleClick.bind(this);
  }

  //here the click is handles so when its clicked the isToggle the boolean toggle between false and true
  handleClick() {
    this.setState((state) => ({
      isToggled: !state.isToggled,
    }));
  }

  render() {
    return (
      <div
        className="text-3xl font-bold underline px-6 py-1 rounded-full cursor-pointer w-[120px]"
        style={{ backgroundColor: this.state.isToggled ? "green" : "red" }}
        onClick={this.handleClick}
      >
        <span
          className={`inline-block transition-transform duration-300 ${
            this.state.isToggled ? "translate-x-5" : "-translate-x-7"
          } mx-2 select-none  ${
            this.state.isToggled ? "bg-[#146013]" : "bg-[#7a1d1d]"
          } rounded-full p-2`}
        >
          {this.state.isToggled ? "ON" : "OFF"}
        </span>
      </div>
    );
  }
}
