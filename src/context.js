import React, { Component } from 'react';
import items from './data';

const CarContext = React.createContext();

export default class CarProvider extends Component {
  state = {
    cars: [],
    sortedCars: [],
    featuredCars: [],
    loading: true,
    type: 'all',
    capacity: 0,
    price: 0,
    minPrice: 0,
    maxPrice: 0,
    smoking: false,
    pets: false
  };

  componentDidMount() {
    let cars = this.formatData(items);
    let featuredCars = cars.filter(car => car.featured === true);
    let maxPrice = Math.max(...cars.map(item => item.price));
    let minPrice = Math.min(...cars.map(item => item.price));
    this.setState({
      cars,
      featuredCars,
      sortedCars: cars,
      loading: false,
      price: maxPrice,
      minPrice,
      maxPrice
    });
  }

  formatData(items) {
    let tempItems = items.map(item => {
      let id = item.sys.id;
      let images = item.fields.images.map(image => image.fields.file.url);
      let car = { ...item.fields, images, id };
      return car;
    });
    return tempItems;
  }

  getCar = slug => {
    let tempCars = [...this.state.cars];
    const car = tempCars.find(car => car.slug === slug);
    return car;
  };

  handleChange = event => {
    const target = event.target;
    const value = target.type === 'checkbox' ? target.checked : target.value;
    const name = target.name;
    this.setState(
      {
        [name]: value
      },
      this.filterCars
    );
  };

  setFilterType = type => {
    this.setState({ type }, this.filterCars);
  };

  resetFilters = () => {
    this.setState(
      prevState => ({
        type: 'all',
        capacity: 0,
        price: prevState.maxPrice,
        smoking: false,
        pets: false
      }),
      this.filterCars
    );
  };

  filterCars = () => {
    let { cars, type, capacity, price, smoking, pets } = this.state;
    let tempCars = [...cars];
    capacity = parseInt(capacity, 10);
    price = parseInt(price, 10);

    if (type !== 'all') {
      tempCars = tempCars.filter(car => car.type === type);
    }

    if (capacity > 0) {
      tempCars = tempCars.filter(car => car.capacity >= capacity);
    }

    tempCars = tempCars.filter(car => car.price <= price);

    if (smoking) {
      tempCars = tempCars.filter(car => car.smoking === true);
    }
    if (pets) {
      tempCars = tempCars.filter(car => car.pets === true);
    }

    this.setState({
      sortedCars: tempCars
    });
  };

  render() {
    return (
      <CarContext.Provider
        value={{
          ...this.state,
          getCar: this.getCar,
          handleChange: this.handleChange,
          setFilterType: this.setFilterType,
          resetFilters: this.resetFilters
        }}
      >
        {this.props.children}
      </CarContext.Provider>
    );
  }
}

const CarConsumer = CarContext.Consumer;

export function withCarConsumer(Component) {
  return function ConsumerWrapper(props) {
    return (
      <CarConsumer>
        {value => <Component {...props} context={value} />}
      </CarConsumer>
    );
  };
}

export { CarProvider, CarConsumer, CarContext };
