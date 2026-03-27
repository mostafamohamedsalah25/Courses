export interface Course {
    id: number;
    title: string;
    instructor: string;
    price: number;
    seats: number;
    imageUrl: string;
    catID: number;
    category: 'Programming' | 'Design' | 'Marketing' | 'Business' | 'Other' ;
}
