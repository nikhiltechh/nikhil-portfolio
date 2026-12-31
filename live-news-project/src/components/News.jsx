import React, { Component } from "react";
import Newsitems from "./Newsitems";
import PropTypes from "prop-types";

export default class News extends Component {
  constructor(prop) {
    super();

    console.log("i am constructor");

    this.state = {
      articles: [],
      loading: false,
      page: 1,
      totalResults: 0,
      searchQuery: "",
    };
  }

  static defaultProps = {
    country: "us",
    pageSize: 12,
    category: "business",
  };

  static propTypes = {
    country: PropTypes.string.isRequired,
    pageSize: PropTypes.number.isRequired,
    category: PropTypes.string.isRequired,
  };

  async componentDidMount() {
  this.setState({
    loading: true,
  });

  let url;

  if (this.props.searchTerm) {
    url = `https://newsapi.org/v2/everything?q=${this.props.searchTerm}&apiKey=4962a0772cc247dbae7424b6d7420100&page=1&pageSize=${this.props.pageSize}`;
  } else {
    url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=4962a0772cc247dbae7424b6d7420100&page=1&pageSize=${this.props.pageSize}`;
  }

  let data = await fetch(url);
  let parsedData = await data.json();

  this.setState({
    articles: parsedData.articles || [],
    totalResults: parsedData.totalResults || 0,
    loading: false,
    page: 1,
  });
}

  handleNext = async () => {
    this.setState({
      loading: true,
    });

    let url = `https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=4962a0772cc247dbae7424b6d7420100&page=${this.state.page + 1}&pageSize=${this.props.pageSize}`;

    let data = await fetch(url);
    let parsedData = await data.json();

    console.log(parsedData);

    this.setState({
      page: this.state.page + 1,
      articles: parsedData.articles || [],
      totalResults: parsedData.totalResults || 0,
      loading: false,
    });
  };

  handlePrev = async () => {
    this.setState({
      loading: true,
    });

    let url = `https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=4962a0772cc247dbae7424b6d7420100&page=${this.state.page - 1}&pageSize=${this.props.pageSize}`;

    let data = await fetch(url);
    let parsedData = await data.json();

    console.log(parsedData);

    this.setState({
      page: this.state.page - 1,
      articles: parsedData.articles || [],
      totalResults: parsedData.totalResults || 0,
      loading: false,
    });
  };

  handleSearch = async (event) => {
    event.preventDefault();

    this.setState({
      loading: true,
      page: 1,
    });

    let url = `https://newsapi.org/v2/everything?q=${this.state.searchQuery}&apiKey=4962a0772cc247dbae7424b6d7420100&page=1&pageSize=${this.props.pageSize}`;

    let data = await fetch(url);
    let parsedData = await data.json();

    console.log(parsedData);

    this.setState({
      articles: parsedData.articles || [],
      totalResults: parsedData.totalResults || 0,
      loading: false,
    });
  };

  handleSearchInput = (event) => {
    this.setState({
      searchQuery: event.target.value,
    });
  };

  render() {
    return (
      <>
        <h1 className="text-center text-danger">Live News</h1>

        <form>
          <input
            type="text"
            className="form-control me-2"
            placeholder="Search News"
            value={this.state.searchQuery}
            onChange={this.handleSearchInput}
          />

          <button className="btn btn-danger" type="submit">
            Search
          </button>
        </form>

        {this.state.loading && (
          <h3 className="text-center">Loading...</h3>
        )}

        <div className="container mt-3">
          <div className="row">
            {this.state.articles.map((element) => (
              <div className="col-md-4 mb-3" key={element.url}>
                <Newsitems
                  title={element.title}
                  description={element.description}
                  url={element.urlToImage}
                  linkUrl={element.url}
                  author={element.author}
                  date={element.publishedAt}
                  source={
                    element.source
                      ? element.source.name
                      : "Unknown"
                  }
                />
              </div>
            ))}
          </div>

          <div className="container d-flex justify-content-between my-4">
            <button
              disabled={this.state.page <= 1 || this.state.loading}
              className="btn btn-dark"
              onClick={this.handlePrev}
            >
              &larr; Previous
            </button>

            <button
              disabled={this.state.loading}
              className="btn btn-dark"
              onClick={this.handleNext}
            >
              Next &rarr;
            </button>
          </div>
        </div>
      </>
    );
  }
}