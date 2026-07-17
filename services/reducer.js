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
    GET_ALL_SOFTWARE, GET_CURRENT_EXCHANGE_RATE, CURRENT_PAGE,
    CURRENT_PAGE_NEWS,
    PRELOADER_EQUIPMENT, GET_ALL_EQUIPMENTS_CATEGORY, GET_ALL_EQUIPMENTS_CATEGORY_DRONE,
    GET_ALL_SOLUTIONS,
    GET_SINGLE_SOLUTIONS
} from './constants';

const initialState = {
    allNews: [],
    singleNew: {},
    allEquipments: [],
    pages: null,
    pagesNews: null,
    singleEquipment: {},
    allCategories: [],
    separateCategories: [],
    allVendors: [],
    allTypes: [],
    allInterfaces: [],
    allTechnologies: [],
    allSoftware: [],
    rate: [],
    currentPage: 0,
    currentPageNews: 0,
    preloaderEquipment: false,
    droneEquipments: {},
    drones: {},
    allSolutions: [],
    singleSolution: {}
};

export default (state = initialState, action) => {
    switch (action.type) {
        case GET_ALL_NEWS: {
            return {
                ...state,
                allNews: action.payload.items,
                pagesNews: action.payload.pages,
            };
        }
        case PRELOADER_EQUIPMENT: {
            return {
                ...state,
                preloaderEquipment: action.payload,
            };
        }
        case GET_SINGLE_NEW: {
            return {
                ...state,
                singleNew: action.payload,
            };
        }
        case GET_ALL_EQUIPMENTS: {
            return {
                ...state,
                allEquipments: action.payload.items,
                pages: action.payload.pages,
            };
        }
        case GET_SEPARATE_CATEGORIES: {
            return {
                ...state,
                separateCategories: action.payload.items,
                pages: action.payload.pages,
            };
        }
        case GET_SINGLE_EQUIPMENT: {
            return {
                ...state,
                singleEquipment: action.payload,
            };
        }
        case GET_ALL_CATEGORIES: {
            return {
                ...state,
                allCategories: action.payload,
            };
        }
        case GET_ALL_VENDORS: {
            return {
                ...state,
                allVendors: action.payload,
            };
        }
        case GET_ALL_TYPES: {
            return {
                ...state,
                allTypes: action.payload,
            };
        }
        case GET_ALL_INTERFACES: {
            return {
                ...state,
                allInterfaces: action.payload,
            };
        }
        case GET_ALL_TECHNOLOGIES: {
            return {
                ...state,
                allTechnologies: action.payload,
            };
        }
        case GET_ALL_SOFTWARE: {
            return {
                ...state,
                allSoftware: action.payload,
            };
        }
        case GET_CURRENT_EXCHANGE_RATE: {
            return {
                ...state,
                rate: action.payload,
            };
        }
        case CURRENT_PAGE: {
            return {
                ...state,
                currentPage: action.payload,
            };
        }
        case CURRENT_PAGE_NEWS: {
            return {
                ...state,
                currentPageNews: action.payload,
            };
        }
        case GET_ALL_EQUIPMENTS_CATEGORY: {
            return {
                ...state,
                droneEquipments: action.payload,
            };
        }
        case GET_ALL_EQUIPMENTS_CATEGORY_DRONE: {
            return {
                ...state,
                drones: action.payload,
            };
        }
        case GET_ALL_SOLUTIONS: {
            return {
                ...state,
                allSolutions: action.payload,
            };
        }
        case GET_SINGLE_SOLUTIONS: {
            return {
                ...state,
                singleSolution: action.payload,
            };
        }
        default:
            return state;
    }
};

