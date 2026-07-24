import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import Complaint from "./pages/Complaint";
import CreateComplaint from "./pages/CreateComplaint";
import ComplaintDetails from "./pages/ComplaintDetails";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";


function App(){

return(

<BrowserRouter>


<Navbar/>


<Routes>


<Route 
path="/"
element={<Login/>}
/>



<Route
path="/dashboard"
element={
<ProtectedRoute>
<Dashboard/>
</ProtectedRoute>
}
/>



<Route
path="/complaints"
element={
<ProtectedRoute>
<Complaint/>
</ProtectedRoute>
}
/>



<Route
path="/create"
element={
<ProtectedRoute>
<CreateComplaint/>
</ProtectedRoute>
}
/>



<Route
path="/complaints/:id"
element={
<ProtectedRoute>
<ComplaintDetails/>
</ProtectedRoute>
}
/>



</Routes>


</BrowserRouter>

)

}


export default App;