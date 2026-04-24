import { useEffect, useState } from "react";
import { TableResults } from "./tbresults";
import "./App.css";
import { MyForm } from "./myForm";
import { DialogBox } from "./dialog";
import { ForwardRef } from "./forwardref";
import { ContextDemo } from "./context";
import { UseReducerDemo } from "./useReducerDemo";
import { Link, Route, Routes } from "react-router-dom";
import { ReactMemo } from "./reactmemo";
import { UsecallbackDemo } from "./usecallback";
import { UseFetch } from "./useFetch";
import { RoutesDemo } from "./RoutesDemo";
import { ErrorBoundaryDemo } from "./erroBoundaryDemo";
import { LoginComponent } from "./myApp/Login";
import { CartApp } from "./myApp/cartApp";
import { ViewItems } from "./myApp/viewItems";

let obj = [
  { name: "abhi", id: 1 },
  { name: "abhinay", id: 2 },
];

function App() {
  const [showTable, ShowTable] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const [obj, setObj] = useState([
    { name: "abhi", id: 1 },
    { name: "abhinay", id: 2 },
  ]);
  console.log("app called again");
  useEffect(() => {
    console.log("useEffect called");
  }, [showTable]);
  const fromChild = (data) => {
    console.log(data);
    setObj([...obj, data]);
  };
  const testContext = true;

  useEffect(() => {
    console.log("useEffect called");
  }, [obj]);
  return (
    <>
      <div style={{ display: "flex", margin: "20px" }}>
        {/* <button style={{color:'blue', marginRight:"10px"}} onClick={() => ShowTable(!showTable)}>{showTable ? "Hide Table results" : "Show Table results"}</button> */}
        {/* <button onClick={()=>setShowForm(!showForm)}>{showForm ? "Hide Form" : "Show Form"}</button> */}
      </div>
      {/* <div>
        <div>{showForm && <MyForm updatedValues={fromChild} />}</div>
        <div>{showTable && <TableResults data={obj} />}</div>
      </div> */}

      {/* <div>
        <button onClick={() => setShowDialog(true)}>showDialog</button>
        <div>{showDialog && <DialogBox />}</div>

      </div> */}
      {/* <div>
      {testContext?< ContextDemo/>:'noData'}
    </div> */}
     <div> <ReactMemo/></div>
      <nav>
        <button style={{fontSize:'30px'}}>
          <Link style={{textDecoration:"none"}} to="/table">table demo</Link>
        </button>
        <button style={{fontSize:'30px'}}>
          <Link style={{textDecoration:"none"}} to="/form">simple form</Link>
        </button>
        <button style={{fontSize:'30px'}}>
          <Link style={{textDecoration:"none"}} to="/usecontext">usecontext</Link>
        </button>
        <button style={{fontSize:'30px'}}>
          <Link style={{textDecoration:"none"}} to='/usereducer'>usereducer</Link>
        </button>
        <button style={{fontSize:'30px'}} className="btn btn-primary">
         <Link style={{textDecoration:"none"}} to="/forwardref">useref</Link>
        </button>
        <button style={{fontSize:"30px"}}>
          <Link style={{textDecoration:"none"}} to="/usecallback">usecallback</Link>
        </button>
        <button>
          <Link to="/useFetch">use fetch</Link>
        </button>
        <button>
          <Link to="/routes">routes demo</Link>
        </button>
        <button>
          <Link to="/errorBoundary">error boundary demo</Link>
        </button>
        <button>
          <Link to="/login">Login </Link>
        </button>
      </nav>
      <Routes>
       
        <Route path="/table" element={<TableResults data={obj} />} />
        <Route path="/usecontext" element={<ContextDemo />}></Route>
        <Route
          path="/form"
          element={<MyForm updatedValues={fromChild} />}
        ></Route>
        <Route path="/usereducer" element={<UseReducerDemo/>}>

        </Route>
        <Route path="/forwardref" element={<ForwardRef/>}></Route>
        <Route path="/usecallback" element={<UsecallbackDemo/>}></Route>
        <Route path="/useFetch" element={<UseFetch/>}></Route>
        <Route path="/routes" element={<RoutesDemo/>}>
        <Route path="/routes/child1" element={<div>Child 1</div>}></Route>
        <Route path="/routes/child2" element={<div>Child 2</div>}></Route>
        </Route>
        <Route path="/errorBoundary" element={<ErrorBoundaryDemo />}></Route>
        <Route path="/login" element={<LoginComponent/>}/>
        <Route path="/cartApp" element={<CartApp/>}/>
        <Route path="/viewItems" element={<ViewItems></ViewItems>}></Route>
        <Route path="*" element={<LoginComponent></LoginComponent>}></Route>

      </Routes>
    </>
  );
}

export default App;
