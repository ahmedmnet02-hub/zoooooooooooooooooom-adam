const params = new URLSearchParams(window.location.search);
const username = params.get("name") || "ملك";
const room = params.get("room") || "1234";

let localStream;
let peers = {}; // لكل شخص في الغرفة
let videoGrid = document.getElementById("videoGrid");
let chatBox = document.getElementById("chatBox");

// الفيديو والصوت
navigator.mediaDevices.getUserMedia({ video: true, audio: true })
.then(stream => {
    localStream = stream;
    addVideoStream(document.getElementById("localVideo"), stream);
    // في النسخة النهائية، كل شخص يتصل مع الآخرين
});

// شات نصي بسيط
function sendMessage(){
    const msg = document.getElementById("messageInput").value;
    if(!msg) return;
    chatBox.value += `${username}: ${msg}\n`;
    document.getElementById("messageInput").value = "";
}

// أزرار التحكم
function toggleMute(){
    localStream.getAudioTracks()[0].enabled = !localStream.getAudioTracks()[0].enabled;
}

function toggleCamera(){
    localStream.getVideoTracks()[0].enabled = !localStream.getVideoTracks()[0].enabled;
}

// إضافة الفيديو للشاشة
function addVideoStream(video, stream){
    video.srcObject = stream;
    video.addEventListener('loadedmetadata', () => {
        video.play();
    });
}

// ملاحظة: اتصال Peer to Peer متعدد الأشخاص يحتاج WebRTC signaling
// هنا الكود منظم وجاهز للتطوير مع أي سيرفر WebSocket أو PeerJS لاحقاً