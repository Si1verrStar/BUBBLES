const objectID =  "urn:adsk.objects:os.object:v0_full_assembly/v0_BUBBLES_FullAssembly.stp"
const base64Encoded = btoa(objectID); //Encode objectID into base64
const unpaddedUrn = base64Encoded
    .replace(/=/g, "")
    .replace(/\//g, "_")
    .replace(/\+/g, "-"); //Remove "=" padding
const documentID = "urn:" + unpaddedUrn; //Add the "urn:" prefix

var viewer;

var options = {
    env: "AutodeskProduction2",
    api: "streamingV2",
    DS_ENDPOINTS: true,
    getAccessToken: async function (onTokenReady) {
        const response = await fetch("http://localhost:3000/api/auth/token");
        const data = await response.json();
        //Set authorisation token
        Autodesk.Viewing.endpoint.AUTH_TOKEN = data.access_token;
        //Legacy header fallback
        Autodesk.Viewing.endpoint.HTTP_REQUEST_HEADERS.Authorization = data.access_token;
        onTokenReady(data.access_token, data.expires_in);
    }
}; 


Autodesk.Viewing.Initializer(options, function onInitialized() {
    Autodesk.Viewing.Document.load(documentID, onDocumentLoadSuccess, onDocumentLoadFailure);});


//Autodesk.Viewing.Document.load() success callback
function onDocumentLoadSuccess(doc) {
    var geometries = doc.getRoot().search({"type":"geometry"});
    if (geometries.length === 0) {
        console.error("Document contains no geometries.");
        return;
    }

    // Choose any of the avialable geometries
    var initGeom = geometries[0];

    // Create Viewer instance
    var viewerDiv = document.getElementById("modelViewer");
    var config = {
        extensions: ["modelFormattingExtension"].concat(initGeom.extensions())
    };
    viewer = new Autodesk.Viewing.Private.GuiViewer3D(viewerDiv, config);
    
    // Load the chosen geometry
    var svfUrl = doc.getViewablePath(initGeom);
    var modelOptions = {
        sharedPropertyDbPath: doc.getFullPath(doc.getRoot().findPropertyDbPath())
    };
    viewer.start(svfUrl, modelOptions, onLoadModelSuccess, onLoadModelError);
}


//Autodesk.Viewing.Document.load() failure callback
function onDocumentLoadFailure(viewerErrorCode) {
    console.error("onDocumentLoadFailure() - errorCode:" + viewerErrorCode);
}


//viewer.loadModel() success callback
//Invoked after the model"s SVF has been initially loaded
//It may trigger before any geometry has been downloaded and displayed on-screen
function onLoadModelSuccess(model) {
    console.log("onLoadModelSuccess()!");
    console.log("Validate model loaded: " + (viewer.model === model));
    console.log(model);
}


//viewer.loadModel() failure callback
//Invoked when there"s an error fetching the SVF file
function onLoadModelError(viewerErrorCode) {
    console.error("onLoadModelError() - errorCode:" + viewerErrorCode);
}