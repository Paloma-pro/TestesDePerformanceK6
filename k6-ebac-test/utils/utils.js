import http from "k6/http"

export default class Utils {
    static getBaseUrl(){
        return `https://localhost:3000/api`
    }
}