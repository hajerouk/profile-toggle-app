import React, { Component } from "react";
import "./App.css";

class App extends Component {
  state = {
    shows: false,
    timeElapsed: 0,
    person: {
      fullName: "John Doe",
      profession: "Software Engineer",
      bio: "I am a passionate software developer who loves building web apps.",
      imgSrc: "https://alis.alberta.ca/media/697690/software-engineer-shutterstock-401334661.jpg",
    }
  };

  // Toggle to show the profile
  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

// a field that shows the time interval since the last component was mounted using the component lifecycle.

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState({ timeElapsed: this.state.timeElapsed + 1 });
    }, 1000);
  }

// Stop the timer to prevent memory leaks when the component is unmounted
  componentWillUnmount() {
    clearInterval(this.timer);
  }

  render() {
    const { shows, person, timeElapsed } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <button
  onClick={this.toggleShow}
  style={{
    padding: "10px 20px",
    fontSize: "16px",
    backgroundColor: "#88bbeeff",
    color: "black",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    transition: "background-color 0.3s"
  }}
  onMouseOver={e => (e.target.style.backgroundColor = "#2a6ca2ff")}
  onMouseOut={e => (e.target.style.backgroundColor = "#5a57f2ff")}
>
  {shows ? "Hide Profile" : "Show Profile"}
</button>

        {shows && (
          <div className="profile-card" style={{ marginTop: "20px" }}>
            <h1>{person.fullName}</h1>
            <p ><strong>Profession:</strong> {person.profession}</p>
            <p>{person.bio}</p>
            <img src={person.imgSrc} alt="profile" style={{ width: "150px", borderRadius: "10px" }} />
          </div>
        )}

        <p style={{ marginTop: "20px" }}>
          Time since mounted: {timeElapsed} second{timeElapsed !== 1 ? "s" : ""}
        </p>
      </div>
    );
  }
}

export default App;
