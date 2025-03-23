
import Leaf from './assets/leaf-svgrepo-com.svg'

function Info() {

    return (
      <div className="sus_box">
          <div className="leaf__icon">
              <img src={Leaf}  alt="Leaf Icon" width="24" height="24"></img>
          </div>
          <div className="sus__title">You have saved ___ compared to other models</div>
          <div className="sus__close"><svg xmlns="http://www.w3.org/2000/svg" width="20" viewBox="0 0 20 20" height="20"><path fill="#393a37" d="m15.8333 5.34166-1.175-1.175-4.6583 4.65834-4.65833-4.65834-1.175 1.175 4.65833 4.65834-4.65833 4.6583 1.175 1.175 4.65833-4.6583 4.6583 4.6583 1.175-1.175-4.6583-4.6583z"></path></svg></div>
      </div>
  
    )
  }
  
  export default Info;