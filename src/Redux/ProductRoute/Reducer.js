import { ADMIN_GET_ALL_PLANTS, GET_All_PLANTS_FAIL, GET_All_PLANTS_REQ, GET_All_PLANTS_SUCCESS, GET_PLANT_FAIL, GET_PLANT_REQ, GET_PLANT_SUCCESS, } from "./ActionType"

const initialState ={
    isLoading: false,
    isError: false,
    plants: [],
    totalPage: 0,
    totalPlants: [],
    adminPlantsList:[]
}

export const reducer = (state=initialState,{type,payload})=>{

    switch(type){
        case GET_PLANT_REQ:
            return {...state,isLoading:true}
        case GET_PLANT_SUCCESS:
            // return {...state,isLoading:false,plants:payload.plants,totalPage:payload.totalPages}
           return {...state,isLoading:false,plants:payload.plants,totalPage:payload.totalPages}
        case GET_PLANT_FAIL:
           return {...state,isLoading:false,isError:true}
        case GET_All_PLANTS_REQ:
            return{...state,isLoading:true}
        case GET_All_PLANTS_SUCCESS:
            return{...state,isLoading:false,totalPlants:payload}
        case GET_All_PLANTS_FAIL:
            return{...state,isLoading:false,isError:true}
            //hemanthchanges
            case ADMIN_GET_ALL_PLANTS:
                console.log(payload,type)
                return{...state,isLoading:false,adminPlantsList:payload}
            //hemanthchanges
        default : return state
    }

}
