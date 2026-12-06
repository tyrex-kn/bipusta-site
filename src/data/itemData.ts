export type ProductData = {
    name: string;
    categories: Array<string>;
    size: ProductSize | "";
    characteristic: Array<ProductChar>;
    description: string;
    price:number
}   

type ProductChar ={
    label: string;
    value: string | number;
}

type ProductSize = {
    size: "S" | "M" | "L" | "XL"
}

// enum Size{
//     S = "S",
//     M = "M",
//     L = "L",
//     XL = "XL"
// }

export const itemData: ProductData = {
    name: "Black Jacket with no Tshirt",
    categories:[
        "Women",
        "Coats",
        "Buisness"
    ],
    size: "",
    characteristic:[
        {
            label: "type",
            value: 123
        },
        {
            label: "type",
            value: 123
        },  
        {
            label: "type",
            value: 123
        },
        {
            label: "type",
            value: 123
        },
        {
            label: "type",
            value: 123
        },
        {
            label: "type",
            value: 123
        },
        {
            label: "type",
            value: 123
        },
        {
            label: "type",
            value: 123
        },
        {
            label: "type",
            value: 123
        },
        {
            label: "type",
            value: 123
        },
        {
            label: "type",
            value: 123
        },
        {
            label: "type",
            value: 123
        },      
    ],
    description: "A versatile transitional wardrobe staple that combines the structure of a jacket with the lightness of a shirt. This piece is crafted from heavy cotton twill with a soft-touch 'peach effect' finish. The loose 'boxy fit' and accent back pleat ensure freedom of movement, making it easy to layer over hoodies or heavy knitwear.",
    price: 60.50
}