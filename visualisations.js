// This is primarily the starter code.
// Change made is added if condition for GUI show/unshow

//container function for the visualisations
function Visualisations(){
    //array to store visualisations
    this.visuals = [];
    //currently selected vis. set to null until vis loaded in
    this.selectedVisual = null;
    
    //add a new visualisation to the array
    //@param vis: a visualisation object
    this.add = function(vis){//function to add a new vis into visuals array,
        this.visuals.push(vis);
        
        //if selectedVisual is null set the new visual as the 
		//current visualiation
        if(this.selectedVisual == null){
            this.selectVisual(vis.name);
        }
    };

    //select a visualisation using it name property
    //@param visName: name property of the visualisation
    //The selectVisual method selects a visualisation by its name property. 
    //It iterates through the visuals array, and if it finds a match for the provided visName, it sets the selectedVisual property to that visualisation. 
        this.selectVisual = function(visName) {
        for(var i = 0; i < this.visuals.length; i++) {
            //Added if condition to check if the visualization incluze GUI.
            //It hides the GUI as default.
            if (this.visuals[i].gui) {
                this.visuals[i].gui.hide();  // hide the GUI of non-selected visuals
            }
            //only when the visualization is selected and it includes GUI (wavepattern in my case), 
            //it displays gui.
            if(visName == this.visuals[i].name) {
                this.selectedVisual = this.visuals[i];
                if (this.selectedVisual.gui) {
                    this.selectedVisual.gui.show();  // show the GUI of selected visual
                }
            }
        }
    }
}

