const Button = (props) => {
  const { buttonText, className } = props;
  return <button className={`button ${className}`}>{buttonText}</button>;
};

const element = (
  <div className="social-container d-flex flex-column justify-content-center align-items-center">
    <h1 className="social-heading">Social Buttons</h1>

    <div className="buttons-container d-flex flex-column flex-md-row justify-content-center align-items-center">
      <Button buttonText="Like" className="like-button" />
      <Button buttonText="Comment" className="comment-button" />
      <Button buttonText="Share" className="share-button" />
    </div>
  </div>
);

ReactDOM.render(element, document.getElementById("root"));
