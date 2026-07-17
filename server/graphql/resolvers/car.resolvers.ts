import { getAllCars } from "../../controllers/car.controller"

// to get the access to the graphql http://localhost:4000/graphql
export const carResolvers = {
    Query: {
        getAllCars: async (parent: any) => await getAllCars()
    }
}