import React, { Component } from "react";
import Navbar from "./components/Navbar";
import News from "./components/News";

export default class App extends Component {
  constructor() {
    super();

    this.state = {
      category: "business",
      searchQuery: "",
      searchTerm: "",
    };
  }

  changeCategory = (category) => {
    this.setState({
      category: category,
      searchTerm: "",
      searchQuery: "",
    });
  };

  handleSearchInput = (event) => {
    this.setState({
      searchQuery: event.target.value,
    });
  };

  handleSearch = (event) => {
    event.preventDefault();

    this.setState({
      searchTerm: this.state.searchQuery,
    });
  };

  render() {
    return (
      <>
        <Navbar
          changeCategory={this.changeCategory}
          searchQuery={this.state.searchQuery}
          handleSearchInput={this.handleSearchInput}
          handleSearch={this.handleSearch}
        />

        <News
          key={this.state.category + this.state.searchTerm}
          country="us"
          category={this.state.category}
          searchTerm={this.state.searchTerm}
          pageSize={12}
        />
      </>
    );
  }
}