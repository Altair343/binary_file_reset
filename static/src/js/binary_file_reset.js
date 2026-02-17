odoo.define('binary_file_reset.reset_binary_file', function (require) {
    "use strict";

    const fieldRegistry = require('web.field_registry');
    const FieldBinaryFile = require('web.basic_fields').FieldBinaryFile;

    const BinaryFileReset = FieldBinaryFile.extend({

        /**
        * @override
        */
        on_file_change: function (e) {
            this._super.apply(this, arguments);
            // Clear input
            this.$('.o_input_file').val('');
        },

    });

    fieldRegistry.add('binary_file_reset', BinaryFileReset);
    return BinaryFileReset;
});