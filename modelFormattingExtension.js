class modelFormattingExtension extends Autodesk.Viewing.Extension {
    constructor(viewer, options) {
        super(viewer, options)
    }

    load() {
        //Ensure the model is centered
        this.viewer.fitToView();
        this.viewer.resize();
        this.viewer.fitToView();

        return true;
    }

    unload() {
        return true;
    }
}


//Register extension name so it can be called
Autodesk.Viewing.theExtensionManager.registerExtension("modelFormattingExtension", modelFormattingExtension);