import React from 'react';

// ici on a un nombre qui montre combien de l'element est afficher
var nombrerender = 0;
var nombreconstrutor = 0;
var nombredismount = 0;
class Car extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        brand: "Ford",
        model: "Mustang",
        color: "red",
        year: 1964
      };
      nombreconstrutor++; 
    }

    changeColor = () => {
      this.setState({color: "blue"});
    }

    // // si l'utilisateur souhaite changer la couleur
    // static getDerivedStateFromProps(props, state) {
    //     return {brand: "Ford",
    //     model: "Mustang",
    //     color: "green",
    //     year: 1964};
    // }
    static getDerivedStateFromProps(props, state) {
        return {favoritecolor: props.favcol };
      }

    componentDidMount() {
        nombredismount++
        setTimeout(() => {
          this.setState({color: "yellow"})
        }, 1000)
    }
    render() {
        // reaffiche toute les 5 seconde quand on change le state
        setTimeout(() => {
        this.setState({color: "dark"})
        }, 5000)
      nombrerender +=1;
      return (
        <div>
          <h1>My {this.state.brand }</h1>
          <p>
            La courleur de la voiture est : {this.state.color} <br/>
            Model: {this.state.model}<br/>
            Annee: {this.state.year}.
          </p>
          <p>nombre rendue {nombrerender}</p>
          <p>nombre construction {nombreconstrutor}</p>
          <p>nombre dismount {nombredismount}</p>
          
          <button
            type="button"
            onClick={this.changeColor}
          >Change color</button>
        </div>
      );
    }
  }

  export default Car;