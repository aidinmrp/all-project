import {SET_PACKAGE}  from './actionType';

const packages = [
    {
        id: 1,
        name: 'استارتاپ',
        duration : 'سالانه',
        title : ' پکیج 1',
        dis1 : 'لورم ایپسوم ',  
        dis2 : 'لورم ایپسوم ',  
        price : 50000, 
    },
    {
        id: 2,
        name: 'اقتصادی',
        duration : 'ماهانه',
        title : ' پکیج 2',
        dis1 : 'لورم ایپسوم ',  
        dis2 : 'لورم ایپسوم ',  
        price : 150000
    },
    {
        id: 3,
        name: 'تخصصی',
        duration : 'ماهانه',
        title : ' پکیج 3',
        dis1 : 'لورم ایپسوم ',  
        dis2 : 'لورم ایپسوم ',  
        price : 250000
    },
    {
        id: 4,
        name: 'شرکتی',
        duration : 'ماهانه',
        title : ' پکیج 4',
        dis1 : 'لورم ایپسوم ',  
        dis2 : 'لورم ایپسوم ',  
        price : 350000
    },
    {
        id: 5,
        name: 'تجاری',
        duration : 'ماهانه',
        title : ' پکیج 5',
        dis1 : 'لورم ایپسوم ',  
        dis2 : 'لورم ایپسوم ',  
        price : 500000
    }
]



export const getPackage = () => {
    return {
        type: SET_PACKAGE,
        payload: packages
    }
}