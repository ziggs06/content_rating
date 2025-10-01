
import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
        likes:0,
        dislikes:0,
        handleLike: () => {
            this.setState((prevState) => ({
                likes: prevState.likes +1
            }));
        },
        handleDislike: () => {
            this.setState((prevState) => ({
                dislikes: prevState.dislikes +1
            }));
        }
        //setState method update the components state by accessing the previous 
        //state (prevState)
        //dislike or like count is incremented by one 
    };
  }

  render() {
    return (
     <>
    <div className='content-rating'>
        <p>
            //add text here
        </p>
    </div>
    <div className='rating-buttons'>
        <button className='like-button' onClick={this.state.handleLike}>
            Like ({this.state.likes})
        </button>

        <button className='dislike-button' onClick={this.state.handleDislike}>
            Dislike ({this.state.dislikes})
        </button>
    </div>
     </>
    );
  }
}

export default ContentRating;
