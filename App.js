import React from 'react';
class Counter extends react.Components{
  constructor(props){
    super(props);
    this.state={
      count:0
    };
    this.increment=this.increment.bind(this);
    this.decrement=this.decrement.bind(this);
    this.reset=this.reset.bind(this);
    }
    increment(){
      this.setState(prevState=>({
        count:prevState.count+1
      }));
      }
      decrement(){
      this.setState(prevState=>({
        count:prevState.count-1
        }));
        }
        reset(){
          this.setState({
            count:0
          });
        }
        render(){
          return(
            <div>
              <h1>current Count:{this.state.count}</h1>
              <button onClick={this.increment}>increment</button>
              <button onClick={this.decrement}>decrement</button>
              <button onClick={this.reset}>reset</button>
              </div>
          );
        }
      }
      export default Counter;