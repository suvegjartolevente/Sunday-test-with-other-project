import { Component } from "react";
import { Button } from "@chakra-ui/react";
import React, { useState } from "react";

// export class Toggle extends Component {
//    constructor(props) {
//        super(props);
//        this.state = { isToggleOn: true };
//        this.handleClick = this.handleClick.bind(this);
//    }

//    handleClick() {
//        this.setState((prevState) => ({
//            isToggleOn: !prevState.isToggleOn,
//        }));
//    }

//    render() {
//        return (
//            <Button onClick={this.handleClick}>
//               {this.state.isToggleOn ? 'ON' : 'OFF'}
//            </Button>
//        );
//    }
// }

export const Toggle = () => {
  const [toggleOn, setToggleOn] = useState(true);

  const clickHandler = () => {
    setToggleOn(!toggleOn);
  };
  return (
    <>
      {toggleOn ? (
        <Button onClick={clickHandler}>On</Button>
      ) : (
        <Button onClick={clickHandler}>Off</Button>
      )}
    </>
  );
};
