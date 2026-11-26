import axios from "axios";
import {
  ADMIN_GET_ALL_PLANTS,
  GET_All_PLANTS_FAIL,
  GET_All_PLANTS_REQ,
  GET_All_PLANTS_SUCCESS,
  GET_PLANT_FAIL,
  GET_PLANT_REQ,
  GET_PLANT_SUCCESS,
} from "./ActionType";

export const getDataFunction = (page,paramsObj) => (dispatch) => {
  dispatch({ type: GET_PLANT_REQ });
  axios
    .get(`https://plant-api-opjp.onrender.com/plants/?page=${page}&limit=6`,paramsObj)
    .then((res) => {
      console.log(res.data.PlantReducer);
      dispatch({ type: GET_PLANT_SUCCESS, payload: res.data });
    })
    .catch((err) => {
      dispatch({ type: GET_PLANT_FAIL, payload: err });
    });
};






export const getAllPlantsFunction = (dispatch)=>{
  dispatch({ type: GET_All_PLANTS_REQ})
  axios.get('https://plant-api-opjp.onrender.com/plants/').then((res)=>{
    console.log(res.data)
    dispatch({ type: GET_All_PLANTS_SUCCESS,payload:res.data})
  }).catch((err)=>{
    dispatch({ type: GET_All_PLANTS_FAIL})
  })
}


//hemanthchanges




//change this route not putting the limit direct / route 

export const getAdminData = (dispatch) => {
  
  axios
    .get(`https://plant-api-opjp.onrender.com/plants/`)
    .then((res) => {
     // console.log(res.data.plants,"adminhemanth");
      dispatch({ type: ADMIN_GET_ALL_PLANTS, payload: res.data.plants });
    })
    .catch((err) => {
      console.log(err,"err while fetching admin plants data")
    });
};


export const addAdminProduct=(data)=>(dispatch)=>{

  const token = localStorage.getItem("token");
         // console.log(token);
          const config = {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json"
            },
          };
         // console.log(config, "con");
        
      
        axios
            .post(`https://plant-api-opjp.onrender.com/plants/add`,data, config)
            .then((res) => {
             // console.log(res, "newdata added");
            })
            .catch((err) => {
           console.log(err,"err")
            });
}
export const editAdminProduct=(id,data)=>(dispatch)=>{

  const token = localStorage.getItem("token");
         // console.log(token);
          const config = {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json"
            },
          };
         // console.log(config, "con");
        
      
     axios
            .patch(`https://plant-api-opjp.onrender.com/plants/update/${id}`,data, config)
            .then((res) => {
              console.log(res, "newdata added");
            })
            .catch((err) => {
           console.log(err,"err")
            });
}


