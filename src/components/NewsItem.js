import React, { Component } from "react";

export class NewsItem extends Component {
  render() {
    let { title, description, imageurl, newsurl, author, date, source } = this.props;
    return (
      <div>
        <div className="container card" style={{ width: "20rem" }}>
        <span className="position-absolute top-0  translate-middle badge rounded-pill bg-danger" style={{left:'50%',zIndex:'1'}}>
               {source}
              </span>
          <img src={imageurl} className="card-img-top" alt="..." />
          <div className="card-body">
            <h5 className="card-title">
              {title.length <= 85 ? title : `${title.substring(0, 86)}...`}{" "}
              
            </h5>
            <p className="card-text">
              {description.length <= 81
                ? description
                : `${description.substring(0, 81)}.....`}
            </p>
            <p className="card-text">
              <small className="text-muted">
                By{" "}
                <span className="badge text-bg-success">
                  {!author ? "Unknown" : author}
                </span>{" "}
                on {new Date(date).toGMTString()}
              </small>
            </p>
            <a href={newsurl} target="_blank" className="btn btn-primary">
              Read More
            </a>
          </div>
        </div>
      </div>
    );
  }
}

export default NewsItem;
