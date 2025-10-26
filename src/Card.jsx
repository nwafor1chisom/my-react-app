import profilePic from "./assets/supercar1.jpeg"

function Card(){
    return(
        <div className="card">
          <img className="card-img" src={profilePic} alt="" />
            <h2 className="card-title">Sport Cars</h2>
            <p className="card-text">This is a Lambogini Urus</p>
        </div>
    );
}

  export default Card
