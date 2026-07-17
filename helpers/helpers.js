export const setLngToLS = (token) => {
    localStorage.setItem('lng', token)
};

export const getLngFromLS = () => {
   return  localStorage.getItem('lng')
};

export const setPreloaderToSS = (bool) => {
    localStorage.setItem('preloader', bool)
};

export const getPreloaderFormSS = () => {
   return  localStorage.getItem('preloader')
};

export const numberWithSpaces = (x) => {
    return x && x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export const changeLng = (lng) => {
    return lng === 'ua' ? 'uk' : lng
};

export const happyBirthDay = () => {
    const dateObj = new Date();
    const month = dateObj.getUTCMonth() + 1; //months from 1-12
    const day = dateObj.getUTCDate();

    if (month < 12 || day < 8) {
        return +new Date().getFullYear() - 2008
    } else {
        return +new Date().getFullYear() - 2007
    }
}


