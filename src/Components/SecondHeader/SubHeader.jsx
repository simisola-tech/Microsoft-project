import "./SubHeader.css";
import Button from "../Button";
const SubHeader = () => {
  return (
    <div className="SubHeaderContainer">
      <div className="subLeft">
        <ul>
          <li>Overview</li>
          <li>Solutions</li>
          <li>Product demos</li>
          <li>Apps and adds-ons</li>
          <li>Customer Stories</li>
          <li>featured news</li>
          <li>Next steps</li>
        </ul>
      </div>
      <div className="subRight">
        <Button
          text="Try for Free"
          style={{
            padding: "10px 25px",
            border: "none",
            color: "white",
            backgroundColor: "#2A446F",
            borderRadius: "10px",
          }}
        />
      </div>
    </div>
  );
};

export default SubHeader;
