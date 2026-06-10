export class ProductData {
    constructor(public id: number,
        public title : string,
        public description : string,
        public price : number,
        public discountPercentage : number,
        public rating : number,
        public stock : number,
        public thumbnail?: string,
        public brand?: string,
        public category?: string,
        public images?: string[]
    ){
    }
}