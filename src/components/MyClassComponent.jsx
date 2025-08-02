import React from "react";

class MyClassComponent extends React.Component {
  componentDidMount() {
    const BTNelement = document.querySelector(".button");
    let isClicked = false;

    BTNelement.addEventListener("click", handleClick);

    function handleClick() {
      isClicked = !isClicked;
      BTNelement.innerHTML = isClicked ? "clicked :O" : "back to normal";
    }
  }

  render() {
    return (
      <div>
        <p>this is class component</p>
        <button className="button">Hello!</button>
      </div>
    );
  }
}

export default MyClassComponent;
