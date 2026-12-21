import SafariServices
import SwiftUI

private let extensionID = "com.ykapf.noshorts.extension"

@main
struct NoShortsApp: App {
    var body: some Scene {
        WindowGroup { ContentView() }
    }
}

struct ContentView: View {
    @Environment(\.scenePhase) private var scenePhase
    @State private var isOn: Bool?

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            Text("No Shorts").font(.largeTitle.bold())
            Text(status).font(.title3).foregroundStyle(.secondary).padding(.top, 4)

            VStack(alignment: .leading, spacing: 18) {
                step(1, "Open Settings, then Apps, Safari, Extensions, No Shorts.")
                step(2, "Turn on Allow Extension.")
                step(3, "Set youtube.com to Allow.")
            }
            .padding(.top, 36)

            Spacer()

            if #available(iOS 26.2, *) {
                Button {
                    SFSafariSettings.openExtensionsSettings(forIdentifiers: [extensionID]) { _ in }
                } label: {
                    Text("Open Safari settings").frame(maxWidth: .infinity)
                }
                .buttonStyle(.borderedProminent)
                .controlSize(.large)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(24)
        .tint(.red)
        .onChange(of: scenePhase, initial: true) { _, phase in
            if phase == .active { refresh() }
        }
    }

    private var status: String {
        switch isOn {
        case true: "On in Safari"
        case false: "Off in Safari"
        default: "Removes Shorts from YouTube in Safari"
        }
    }

    private func step(_ number: Int, _ text: String) -> some View {
        HStack(alignment: .firstTextBaseline, spacing: 14) {
            Text("\(number)").font(.headline).foregroundStyle(.red)
            Text(text)
        }
    }

    private func refresh() {
        guard #available(iOS 26.2, *) else { return }
        SFSafariExtensionManager.getStateOfExtension(withIdentifier: extensionID) { state, _ in
            let enabled = state?.isEnabled
            Task { @MainActor in isOn = enabled }
        }
    }
}
