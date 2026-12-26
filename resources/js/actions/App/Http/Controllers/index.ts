import LandingController from './LandingController'
import CatalogDetailController from './CatalogDetailController'
import CartController from './CartController'
import Customer from './Customer'
import Admin from './Admin'
import Settings from './Settings'
import Media from './Media'
const Controllers = {
    LandingController: Object.assign(LandingController, LandingController),
CatalogDetailController: Object.assign(CatalogDetailController, CatalogDetailController),
CartController: Object.assign(CartController, CartController),
Customer: Object.assign(Customer, Customer),
Admin: Object.assign(Admin, Admin),
Settings: Object.assign(Settings, Settings),
Media: Object.assign(Media, Media),
}

export default Controllers