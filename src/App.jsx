import { BrowserRouter, Link, Route, Routes } from "react-router-dom"
import Dashboard from "./Dashboard"
import User from "./User"
import Product from "./Product"
import Blog from "./Blog"
import "./Style.css"

function App() {
  return (
    <>
    <BrowserRouter>
    <div className="dashboard1 d-lg-flex">
      {/* Desktop view navigation section */}
      <div className="sidebar d-none d-lg-block d-flex"> 
        <div className="logo1 d-flex container justify-content-around mt-lg-2">
          <img src="../images/illustration/logo.png" alt="" />
          <h1 className="fs-2 fw-bold">Dashboard</h1>
        </div> 
        <hr/>      
        <div className="m-3">
          <Link to="/" className="anc fs-4 fw-bold">Home</Link>
        </div>
        <div className="m-3">
          <Link to="/user" className="anc fs-4 fw-bold">User</Link>
        </div>
        <div className="m-3">
          <Link to="/product" className="anc fs-4 fw-bold">Product</Link>
        </div>
        <div className="m-3">
          <Link to="/blog" className="anc  fs-4 fw-bold">Blog</Link>
        </div>
      </div>

     {/* Mobile view navgation section */}
      <div className="d-lg-none">
        <div className="logo1 d-flex container justify-content-between mb-2">
          <img src="../images/illustration/logo.png" alt="" />                
          <button class="btn" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight"><h1 className="fs-2 fw-bold">Dashboard</h1></button>
        </div>
        <hr/>
        <div class="offcanvas offcanvas-end" tabindex="-1" id="offcanvasRight" aria-labelledby="offcanvasRightLabel">
          <div class="offcanvas-header">
            <h5 class="offcanvas-title" id="offcanvasRightLabel">
              <div className="logo1 d-flex">
              <img src="../images/illustration/logo.png" alt="" />
              <h1 className="fs-2 fw-bold">Dashboard</h1>
              </div>
            </h5>
           <button type="button" class="btn-close" data-bs-dismiss="offcanvas"></button>
         </div>
         <div class="offcanvas-body">
            <div className="m-3">
          <Link to="/" className="anc fs-4 fw-bold">Home</Link>
        </div>
        <div className="m-3">
          <Link to="/user" className="anc fs-4 fw-bold">User</Link>
        </div>
        <div className="m-3">
          <Link to="/product" className="anc fs-4 fw-bold">Product</Link>
        </div>
        <div className="m-3">
          <Link to="/blog" className="anc  fs-4 fw-bold">Blog</Link>
        </div>
         </div>
        </div>
      </div>

      <hr className="border d-none d-lg-block"/>
      <div className="contents">
        <Routes>
          <Route path="/" element={<Dashboard/>}></Route>
          <Route path="/user" element={<User/>}></Route>
          <Route path="/product" element={<Product/>}></Route>
          <Route path="/blog" element={<Blog/>}></Route>
        </Routes>
      </div>
    </div>    
    </BrowserRouter>      
    </>
  )
}

export default App
