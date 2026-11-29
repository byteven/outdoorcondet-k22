import DashboardController from './DashboardController'
import CategoryController from './CategoryController'
import CustomerController from './CustomerController'
import AttributeController from './AttributeController'
import ProductController from './ProductController'
import PackageController from './PackageController'
import RentalController from './RentalController'
import MaintenanceController from './MaintenanceController'
import RentalCalendarController from './RentalCalendarController'
import PosController from './PosController'
const Admin = {
    DashboardController: Object.assign(DashboardController, DashboardController),
CategoryController: Object.assign(CategoryController, CategoryController),
CustomerController: Object.assign(CustomerController, CustomerController),
AttributeController: Object.assign(AttributeController, AttributeController),
ProductController: Object.assign(ProductController, ProductController),
PackageController: Object.assign(PackageController, PackageController),
RentalController: Object.assign(RentalController, RentalController),
MaintenanceController: Object.assign(MaintenanceController, MaintenanceController),
RentalCalendarController: Object.assign(RentalCalendarController, RentalCalendarController),
PosController: Object.assign(PosController, PosController),
}

export default Admin