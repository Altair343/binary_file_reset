# Binary file reset

This module allows the onchange method to be triggered when
a file with the same name is reloaded and its content has changed
after clicking Select in a binary field.

![Select](static/src/img/img.PNG)

1. Install the module
2. Add the widget property with the key "binary_file_reset".

Code example:
### xml view ###
```xml
<!-- Step 3 - code example -->
<record id="book_view_form" model="ir.ui.view">
    <field name="name">book.view.form</field>
    <field name="model">sd.book</field>
    <field name="arch" type="xml">
        <form string="Book">
            <header>
            </header>
            <sheet>
                <group>
                    <group>
                        <field name="name"/>
                    </group>
                    <group>
                        <field name="file_report" filename="file_report_name" widget="binary_file_reset"/>
                        <field name="file_report_name" invisible = "1"/>
                    </group>
                </group>
            </sheet>
        </form>
    </field>
</record>
```