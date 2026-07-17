import {
    GET_ALL_NEWS,
    GET_SINGLE_NEW,
    GET_ALL_EQUIPMENTS,
    GET_SINGLE_EQUIPMENT,
    GET_ALL_CATEGORIES,
    GET_SEPARATE_CATEGORIES,
    GET_ALL_VENDORS,
    GET_ALL_TYPES,
    GET_ALL_INTERFACES,
    GET_ALL_TECHNOLOGIES,
    GET_ALL_SOFTWARE,
    GET_CURRENT_EXCHANGE_RATE,
    CURRENT_PAGE,
    CURRENT_PAGE_NEWS,
    PRELOADER_EQUIPMENT,
    GET_ALL_EQUIPMENTS_CATEGORY,
    GET_ALL_EQUIPMENTS_CATEGORY_DRONE,
    GET_ALL_SOLUTIONS,
    GET_SINGLE_SOLUTIONS
} from './constants';
import axios from "axios";
import {API_ROOT} from "../helpers/constants";

export const getAllNews = (page, perPage, lang, type) => async (dispatch, getState) => {
    const response = await axios.get(`${API_ROOT}/blog/posts?page=${page}&published=true&per_page=${perPage}&lang=${lang}${type ? '&type='+ type : ''}`);
    dispatch({type: GET_ALL_NEWS, payload: response.data});
};

export const getFilterNews = (type, page, perPage, lang) => async (dispatch, getState) => {
    const response = await axios.get(`${API_ROOT}/blog/posts?type=${type}&page=${page}&per_page=${perPage}&lang=${lang}`);
    dispatch({type: GET_ALL_NEWS, payload: response.data});
};

export const getSingleNew = (id) => async (dispatch, getState) => {
    const response = await axios.get(`${API_ROOT}/blog/post/${id}`)
    dispatch({type: GET_SINGLE_NEW, payload: response.data});
};

export const getAllEquipments = (page, perPage, searchTerm) => async (dispatch, getState) => {
    if (searchTerm) {
        dispatch({type: PRELOADER_EQUIPMENT, payload: true});
        const response = await axios.get(`${API_ROOT}/equipment?page=${page}&published=true&search=${searchTerm}&per_page=${perPage}`);
        dispatch({type: GET_ALL_EQUIPMENTS, payload: response.data});
        dispatch({type: PRELOADER_EQUIPMENT, payload: false});
    } else {
        dispatch({type: PRELOADER_EQUIPMENT, payload: true});
        const response = await axios.get(`${API_ROOT}/equipment?page=${page}&published=true&per_page=${perPage}`);
        dispatch({type: GET_ALL_EQUIPMENTS, payload: response.data});
        dispatch({type: PRELOADER_EQUIPMENT, payload: false});
    }
};

// export const getSearchEquipments = (page, searchTerm) => async (dispatch, getState) => {
//     dispatch({type: PRELOADER_EQUIPMENT, payload: true});
//     const response = await axios.get(`${API_ROOT}/equipment?page=${page}&search=${searchTerm}&per_page=100`);
//     dispatch({type: GET_ALL_EQUIPMENTS, payload: response.data});
//     dispatch({type: PRELOADER_EQUIPMENT, payload: false});
// };

export const getAllEquipmentsFilter = (obj) => async (dispatch, getState) => {
    dispatch({type: PRELOADER_EQUIPMENT, payload: true});
    const response = await axios.post(`${API_ROOT}/equipment/filter`, obj);
    dispatch({type: GET_ALL_EQUIPMENTS, payload: response.data});
    dispatch({type: PRELOADER_EQUIPMENT, payload: false});
};

export const getEquipmentsCategory = (num) => async (dispatch, getState) => {
    const response = await axios.get(`${API_ROOT}/equipment?category=${num}&page=${1}&published=true&per_page=${100}`);
    if (num === 17) {
        dispatch({type: GET_ALL_EQUIPMENTS_CATEGORY, payload: response.data});
    } else {
        dispatch({type: GET_ALL_EQUIPMENTS_CATEGORY_DRONE, payload: response.data});
    }
};

export const getSeparateCategories = (idCategory, page, perPage) => async (dispatch, getState) => {
    const response = await axios.get(`${API_ROOT}/equipment?category=${idCategory}&page=${page}&published=true&per_page=${perPage}`);
    dispatch({type: GET_SEPARATE_CATEGORIES, payload: response.data});
};

export const getSeparateCategoriesFilter = (obj) => async (dispatch, getState) => {
    const response = await axios.post(`${API_ROOT}/equipment/filter`, obj);
    dispatch({type: GET_SEPARATE_CATEGORIES, payload: response.data});
};

export const getListCategories = () => async (dispatch, getState) => {
    const response = await axios.get(`${API_ROOT}/equipment/category`);
    dispatch({type: GET_ALL_CATEGORIES, payload: response.data});
};

export const getSingleEquipment = (id) => async (dispatch, getState) => {
    const response = await axios.get(`${API_ROOT}/equipment/${id}`)
    dispatch({type: GET_SINGLE_EQUIPMENT, payload: response.data});
};

export const getAllVendors = () => async (dispatch, getState) => {
    const response = await axios.get(`${API_ROOT}/vendor`)
    dispatch({type: GET_ALL_VENDORS, payload: response.data});
};

export const getAllTypes = () => async (dispatch, getState) => {
    const response = await axios.get(`${API_ROOT}/equipment/type`)
    dispatch({type: GET_ALL_TYPES, payload: response.data});
};

export const getAllInterfaces = () => async (dispatch, getState) => {
    const response = await axios.get(`${API_ROOT}/equipment/interface`)
    dispatch({type: GET_ALL_INTERFACES, payload: response.data});
};

export const getAllTechnologies = () => async (dispatch, getState) => {
    const response = await axios.get(`${API_ROOT}/equipment/technology`)
    dispatch({type: GET_ALL_TECHNOLOGIES, payload: response.data});
};

export const getAllSoftware = () => async (dispatch, getState) => {
    const response = await axios.get(`${API_ROOT}/equipment/software`)
    dispatch({type: GET_ALL_SOFTWARE, payload: response.data});
};

export const getCurrentExchangeRate = () => async (dispatch, getState) => {
    const response = await axios.get(`https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?valcode=USD&json`)
    dispatch({type: GET_CURRENT_EXCHANGE_RATE, payload: response.data});
};

export const setCurrentPage = (currentPage) => async (dispatch, getState) => {
    dispatch({type: CURRENT_PAGE, payload: currentPage});
};
export const setCurrentPageNews = (currentPage) => async (dispatch, getState) => {
    dispatch({type: CURRENT_PAGE_NEWS, payload: currentPage});
};

export const getAllSolutions = (lng, group) => async (dispatch, getState) => {
    const response = group ? await axios.get(`${API_ROOT}/solutions?lang=${lng}&group=${group}`) : await axios.get(`${API_ROOT}/solutions?lang=${lng}`);
    dispatch({type: GET_ALL_SOLUTIONS, payload: response.data});
};

export const getSingleSolutions = (id) => async (dispatch, getState) => {
    const response = await axios.get(`${API_ROOT}/solution/${id}`);
    dispatch({type: GET_SINGLE_SOLUTIONS, payload: response.data});
};