/*global QUnit*/

sap.ui.define([
	"com/tableproject/controller/Mainview1.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Mainview1 Controller");

	QUnit.test("I should test the Mainview1 controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
