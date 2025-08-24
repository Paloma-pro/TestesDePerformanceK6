// import http from "k6/http"

// export default class Utils {
//     static getBaseUrl(){
//         return `http://localhost:3000/api`
//     }
// }

export default class Utils{
    static getBaseUrl(){
        switch(process.env.NODE_ENV){
            case 'development':
                return `http://host.docker.internal:3000/api`
            case 'production':
                return `http://localhost:3000/api`
        }
    }
}