# Mini-Message-Board

This app is made using Express JS
I use the routers to separate the route then I use
EJS in the views folder to create html for the app.

This app's home page shows all the messages and their user
names with their dates created, it also allow the user to
create new user and message by going to the '/new' route
then I also added a details link on each message section
in the home page so if it is clicked the details route will
be called and it will contain the parameter of the message
with will be retrieve with 'req.params.id' to then compare it
to the database(the Messages array) and then show all the info
boldly on the details route.

# Author : FORSAKANG CHOFOR JUNIOR
