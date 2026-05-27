sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
   
], (Controller, JSONModel,Filter, FilterOperator, Sorter) => {
    "use strict";

    return Controller.extend("com.tableproject.controller.Mainview1", {

        onInit: function () {

           var oData = {
    employees: [
        { id: "E101", nameofthestudent: "Charan", age: 23, city: "Hyderabad", role: "Developer", salary: 40000, status: "Active", joiningDate: "2022-01-15" },
        { id: "E102", nameofthestudent: "Ravi", age: 25, city: "Vizag", role: "Tester", salary: 35000, status: "Inactive", joiningDate: "2021-11-20" },
        { id: "E103", nameofthestudent: "Anil", age: 28, city: "Chennai", role: "Manager", salary: 60000, status: "Active", joiningDate: "2020-05-10" },
        { id: "E104", nameofthestudent: "Sneha", age: 24, city: "Bangalore", role: "Designer", salary: 45000, status: "Active", joiningDate: "2023-02-01" },
        { id: "E105", nameofthestudent: "Kiran", age: 27, city: "Pune", role: "Developer", salary: 42000, status: "Inactive", joiningDate: "2022-07-18" },
        { id: "E106", nameofthestudent: "Divya", age: 26, city: "Delhi", role: "HR", salary: 38000, status: "Active", joiningDate: "2021-03-25" },
        { id: "E107", nameofthestudent: "Arjun", age: 29, city: "Mumbai", role: "Lead", salary: 70000, status: "Active", joiningDate: "2019-09-12" },
        { id: "E108", nameofthestudent: "Meena", age: 22, city: "Kolkata", role: "Intern", salary: 20000, status: "Inactive", joiningDate: "2023-06-01" },
        { id: "E109", nameofthestudent: "Suresh", age: 31, city: "Hyderabad", role: "Manager", salary: 65000, status: "Active", joiningDate: "2018-12-30" },
        { id: "E110", nameofthestudent: "Pooja", age: 23, city: "Vizag", role: "Tester", salary: 34000, status: "Active", joiningDate: "2022-10-05" },

        { id: "E111", nameofthestudent: "Rahul", age: 26, city: "Bangalore", role: "Developer", salary: 48000, status: "Active", joiningDate: "2021-08-14" },
        { id: "E112", nameofthestudent: "Priya", age: 24, city: "Chennai", role: "Designer", salary: 41000, status: "Inactive", joiningDate: "2022-04-19" },
        { id: "E113", nameofthestudent: "Vikram", age: 30, city: "Pune", role: "Manager", salary: 72000, status: "Active", joiningDate: "2019-01-11" },
        { id: "E114", nameofthestudent: "Anusha", age: 27, city: "Hyderabad", role: "HR", salary: 39000, status: "Active", joiningDate: "2020-06-23" },
        { id: "E115", nameofthestudent: "Karthik", age: 28, city: "Mumbai", role: "Lead", salary: 68000, status: "Inactive", joiningDate: "2018-03-17" },
        { id: "E116", nameofthestudent: "Deepa", age: 25, city: "Delhi", role: "Tester", salary: 36000, status: "Active", joiningDate: "2023-01-09" },
        { id: "E117", nameofthestudent: "Naveen", age: 29, city: "Kolkata", role: "Developer", salary: 50000, status: "Active", joiningDate: "2021-12-12" },
        { id: "E118", nameofthestudent: "Swathi", age: 23, city: "Vizag", role: "Intern", salary: 22000, status: "Inactive", joiningDate: "2023-07-21" },
        { id: "E119", nameofthestudent: "Manoj", age: 32, city: "Chennai", role: "Manager", salary: 75000, status: "Active", joiningDate: "2017-05-30" },
        { id: "E120", nameofthestudent: "Lavanya", age: 26, city: "Bangalore", role: "Designer", salary: 43000, status: "Active", joiningDate: "2022-09-15" }
    ]
};

            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel);

        }

    });
});      